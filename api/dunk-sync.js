import crypto from 'node:crypto';
import {getRepoContext,gh} from '../server-lib/github.js';
import {json,bearerFrom} from '../server-lib/security.js';

async function handle(req){
  const reply=(data,status)=>json(req,data,status);
  const token=bearerFrom(req);
  if(crypto.createHash('sha256').update(token).digest('hex')!=='d4c86158a116a77cb72c12b3da51226e7a900060e41ab228b1a7a2bd6e150a8a') return reply({},401);
  const key=crypto.createHash('sha256').update('dunk-v2:'+token).digest();
  try{
    const {base,headers,branch}=getRepoContext();
    const url=base+'/contents/projects/dunk-100/data/private-v2.json';
    let file;
    try{file=await gh(url+'?ref='+encodeURIComponent(branch)+'&t='+Date.now(),{headers});}
    catch(e){if(e.status!==404)throw e;}
    let data={};
    if(file){
      const {iv,tag,body}=JSON.parse(Buffer.from(file.content,'base64').toString());
      const dec=crypto.createDecipheriv('aes-256-gcm',key,Buffer.from(iv,'base64'));
      dec.setAuthTag(Buffer.from(tag,'base64'));
      data=JSON.parse(Buffer.concat([dec.update(body,'base64'),dec.final()]).toString());
    }
    if(req.method==='GET')return reply(data);
    const raw=await req.text();
    if(raw.length>400000)return reply({},413);
    const patch=JSON.parse(raw);
    let changed=false;
    for(const [k,v] of Object.entries(patch)){
      if(!/^(takeoff|(log|session)\.([1-9]\d?|100))$/.test(k)||!Number.isSafeInteger(v.at)||v.at<0||v.at>Date.now()+300000||!('value' in v)||JSON.stringify(v).length>3500)return reply({},400);
      if(!data[k]||v.at>data[k].at){data[k]=v;changed=true;}
    }
    if(changed){
      const iv=crypto.randomBytes(12);
      const enc=crypto.createCipheriv('aes-256-gcm',key,iv);
      const body=Buffer.concat([enc.update(JSON.stringify(data)),enc.final()]).toString('base64');
      const content=Buffer.from(JSON.stringify({body,iv:iv.toString('base64'),tag:enc.getAuthTag().toString('base64')})).toString('base64');
      await gh(url,{headers,method:'PUT',body:JSON.stringify({branch,content,sha:file?.sha,message:'Sync encrypted training progress [skip ci]'})});
    }
    return reply(data);
  }catch(e){return reply({},[409,422].includes(e.status)?409:503);}
}
export {handle as GET,handle as POST};
