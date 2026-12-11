(()=>{var br=document.documentElement;function sh(){let s=getComputedStyle(br).getPropertyValue("--ink").trim(),e,t,i,r=s.match(/^#?([0-9a-f]{6})$/i);if(r){let a=parseInt(r[1],16);e=a>>16&255,t=a>>8&255,i=a&255}else if(r=s.match(/rgba?\((\d+)[^\d]+(\d+)[^\d]+(\d+)/))e=+r[1],t=+r[2],i=+r[3];else return null;let n=[e,t,i].map(a=>{let o=a/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)});return .2126*n[0]+.7152*n[1]+.0722*n[2]}var rh={Cheetah_Cover_Title:1,Wordmark_Subtitle:1};function nh(s){let e=window.__replica;!e||!e.scene||e.scene.traverse(t=>{if(rh[t.name]&&t.material&&t.material.color){let i=s?1774866:16777215;t.material.color.getHex()!==i&&t.material.color.setHex(i)}})}function la(){let s=sh();if(s==null)return;let e=s>.32,t=e?"light":"dark";br.dataset.tone!==t&&(br.dataset.tone=t),nh(e)}la();new MutationObserver(la).observe(br,{attributes:!0,attributeFilter:["style","data-theme"]});[0,250,900,2e3,4e3,8e3].forEach(s=>setTimeout(la,s));var Wr=[{key:"wuxian",name:"\u65E0\u9650",aspect:.80041152,url:"assets/52137db37f.webp"},{key:"xiaobai",name:"\u7F57\u5C0F\u767D",aspect:.69545455,url:"assets/f6243ae815.webp"},{key:"fengxi",name:"\u98CE\u606F",aspect:.54466231,url:"assets/a144d9183d.webp"},{key:"agen",name:"\u963F\u6839",aspect:.44364162,url:"assets/418a8d657e.webp"},{key:"xuanli",name:"\u7384\u79BB",aspect:.65379404,url:"assets/335630df6d.webp"},{key:"huangshou",name:"\u7687\u53D7",aspect:1.46938776,url:"assets/73548a0c8f.webp"},{key:"heixiu",name:"\u9ED1\u54BB",aspect:1.59322034,url:"assets/6efeee4bef.webp"},{key:"daji",name:"\u5927\u5409",aspect:.78319328,url:"assets/3abaefb91a.webp"},{key:"xiaohei",name:"\u7F57\u5C0F\u9ED1",aspect:1,url:"assets/f10201194c.webp"},{key:"diting",name:"\u8C1B\u542C",aspect:.71706454,url:"assets/9811dbbe07.webp"},{key:"bidiu",name:"\u6BD4\u4E22",aspect:1.05847953,url:"assets/2bdca6565d.webp"}];var pA=[{key:"luye",name:"\u9E7F\u91CE",tag:"\u539F\u753B",aspect:.300429,url:"assets/0b7ad9e15b.webp"},{key:"sheet_1",name:"\u5996\u7CBE\u7FA4\u50CF \xB7 \u8BBE\u5B9A\u7A3F",tag:"\u8BBE\u5B9A\u7A3F",aspect:.451977,url:"assets/ec93089e6a.webp"},{key:"sheet_2",name:"\u4F1A\u9986\u5996\u7CBE \xB7 \u8BBE\u5B9A\u7A3F",tag:"\u8BBE\u5B9A\u7A3F",aspect:.73903,url:"assets/cffc0224f8.webp"},{key:"sheet_3",name:"\u54EA\u5412 \xB7 \u4EBA\u7269\u8BBE\u5B9A",tag:"\u8BBE\u5B9A\u7A3F",aspect:1.777778,url:"assets/38ff4f3b51.webp"},{key:"sheet_4",name:"\u9E7F\u91CE \xB7 \u4EBA\u7269\u8BBE\u5B9A",tag:"\u8BBE\u5B9A\u7A3F",aspect:.929885,url:"assets/2faf7a826e.webp"},{key:"sheet_5",name:"\u5C0F\u9ED1 \xB7 \u4EBA\u7269\u8BBE\u5B9A",tag:"\u8BBE\u5B9A\u7A3F",aspect:.817439,url:"assets/4a8e4ca448.webp"},{key:"fireheix",name:"\u5C0F\u9ED1 \xB7 \u708E\u517D\u5F62\u6001",tag:"\u539F\u753B",cat:"\u4E3B\u89D2",aspect:.783333,intro:"\u5996\u7075\u7C3F\u5361\u7ED8\u91CC\u7684\u517D\u5F62\u5C0F\u9ED1\uFF1A\u5706\u5934\u3001\u80CC\u4E0A\u5E26\u9CDE\u523A\uFF0C\u4E00\u53E3\u706B\u55B7\u5F97\u53C8\u76F4\u53C8\u7A33\u3002",url:"assets/817118487f.webp"},{key:"ruoshui",name:"\u82E5\u6C34",tag:"\u539F\u753B",cat:"\u4F1A\u9986",aspect:.515924,intro:"\u72D0\u5996\uFF0C\u5996\u7075\u4F1A\u9986\u6267\u884C\u8005\uFF0C\u9E20\u8001\u7684\u5F92\u5F1F\u3002\u5D07\u62DC\u65E0\u9650\uFF0C\u559C\u6B22\u4EBA\u7C7B\u7684\u5C0F\u73A9\u610F\u513F\u3002",url:"assets/5377a5be2d.webp"},{key:"panjing",name:"\u6F58\u9756",tag:"\u539F\u753B",cat:"\u4F1A\u9986",aspect:.451243,intro:"\u9F99\u6E38\u4F1A\u9986\u9986\u957F\uFF0C\u8D1F\u8D23\u4E0E\u4EBA\u7C7B\u4EA4\u6D89\u3002\u62C4\u62D0\u3001\u6234\u773C\u955C\uFF0C\u8EAB\u8FB9\u8DDF\u7740\u4E94\u5C3E\u767D\u9E1F\u3002",url:"assets/1c79466335.webp"},{key:"panjing_sheet",name:"\u6F58\u9756 \xB7 \u4EBA\u7269\u8BBE\u5B9A",tag:"\u8BBE\u5B9A\u7A3F",cat:"\u8BBE\u5B9A",aspect:.707182,intro:"\u5B98\u65B9\u4EBA\u7269\u8BBE\u5B9A\u7A3F\uFF1A\u4E94\u5C3E\u767D\u9E1F\u3001\u6CD5\u6756\u3001\u8033\u5760\u4E0E\u4E24\u5957\u6B63\u88C5\uFF0C\u9986\u957F\u7684\u7EC6\u8282\u90FD\u5728\u8FD9\u91CC\u3002",url:"assets/7166888f9a.webp"},{key:"fengxi_art",name:"\u98CE\u606F \xB7 \u63D2\u753B",tag:"\u63D2\u753B",cat:"\u5996\u7CBE",aspect:.734788,intro:"\u5750\u5728\u6811\u4E0A\u9017\u5F04\u5C0F\u5996\u7CBE\u7684\u98CE\u606F\u3002\u4ED6\u60F3\u8981\u7684\uFF0C\u53EA\u662F\u4E00\u7247\u5C5E\u4E8E\u81EA\u5DF1\u7684\u68EE\u6797\u3002",url:"assets/e965d693d4.webp"},{key:"nezha_draft",name:"\u54EA\u5412 \xB7 \u624B\u7A3F",tag:"\u8BBE\u5B9A\u7A3F",cat:"\u8BBE\u5B9A",aspect:1.5,intro:"\u4F1A\u9986\u521B\u59CB\u4EBA\u4E4B\u4E00\uFF0C\u7A7F\u5F97\u6BD4\u8C01\u90FD\u65F6\u9AE6\u3002\u624B\u7A3F\u91CC\u662F\u5F69\u8272\u6210\u7A3F\u4E0E\u7EBF\u7A3F\u7684\u5BF9\u7167\u3002",url:"assets/f048687901.webp"},{key:"elders",name:"\u4F1A\u9986\u957F\u8001 \xB7 \u7FA4\u50CF",tag:"\u8BBE\u5B9A\u7A3F",cat:"\u8BBE\u5B9A",aspect:1.413934,intro:"\u5341\u4F4D\u4F1A\u9986\u957F\u8001\u7684\u5B98\u65B9\u8BBE\u5B9A\u7FA4\u50CF\uFF1A\u767D\u53D1\u8001\u8005\u3001\u7EA2\u8863\u5DE8\u6C49\u3001\u9752\u89D2\u5C11\u5E74\u2026\u2026\u5404\u9986\u7684\u5E95\u724C\u3002",url:"assets/335d7774a7.webp"},{key:"yaoguai",name:"\u5996\u7CBE\u540D\u5F55 \xB7 \u8BBE\u5B9A\u8868",tag:"\u8BBE\u5B9A\u7A3F",cat:"\u8BBE\u5B9A",aspect:.457143,intro:"\u516D\u6392\u4E09\u5341\u4F59\u4F4D\u5996\u7CBE\u7684\u89D2\u8272\u8BBE\u5B9A\u603B\u8868\uFF0C\u4ECE\u4F1A\u9986\u6267\u4E8B\u5230\u5E02\u4E95\u5C0F\u5996\uFF0C\u4E00\u4E00\u5728\u518C\u3002",url:"assets/49c3b8586f.webp"},{key:"tianhu",name:"\u5929\u864E",tag:"\u539F\u753B",cat:"\u5996\u7CBE",aspect:1.139594,intro:"\u79BB\u5C9B\u7EC4\u91CC\u6700\u5C0F\u7684\u4E00\u53EA\uFF0C185 \u5C81\u3002\u770B\u7740\u51F6\uFF0C\u5176\u5B9E\u5F88\u4E56\uFF0C\u4E0D\u600E\u4E48\u4F1A\u8BB2\u8BDD\u3002",url:"assets/22c64fbda2.webp"},{key:"tianhu_draft",name:"\u5929\u864E \xB7 \u8BBE\u8BA1\u624B\u7A3F",tag:"\u8BBE\u5B9A\u7A3F",cat:"\u8BBE\u5B9A",aspect:.860585,intro:"\u5B98\u65B9\u8BBE\u8BA1\u624B\u7A3F\uFF1A\u8349\u5E3D\u3001\u5FF5\u73E0\u3001\u82B1\u88E4\u8869\uFF0C\u548C\u4E00\u53EA\u8EBA\u5728\u8349\u91CC\u7684\u5C0F\u9ED1\u3002",url:"assets/a6079f876d.webp"},{key:"xuhuai",name:"\u865A\u6DEE",tag:"\u539F\u753B",cat:"\u5996\u7CBE",aspect:.75,intro:"\u51B0\u7CFB\uFF0C\u66FE\u662F\u9F99\u6E38\u7B2C\u4E00\u5996\u7CBE\u3002\u79BB\u5C9B\u7EC4\u91CC\u6700\u5E74\u957F\u7684\u4E00\u4E2A\uFF0C\u51B7\u5F97\u8FDE\u963F\u6839\u90FD\u6BD4\u4E0D\u8FC7\u3002",url:"assets/ec77797f82.webp"},{key:"jiuxian",name:"\u9152\u4ED9",tag:"\u539F\u753B",cat:"\u4F1A\u9986",aspect:.854902,intro:"\u4F1A\u9986\u957F\u8001\uFF0C\u9152\u846B\u82A6\u4E0D\u79BB\u624B\uFF0C\u4E00\u53E3\u9152\u4E00\u53E3\u4ED9\u6C14\u3002",url:"assets/0b3f994b3f.webp"},{key:"fenmo",name:"\u7C89\u672B",tag:"\u539F\u753B",cat:"\u4F1A\u9986",aspect:.696154,intro:"\u4F1A\u9986\u957F\u8001\uFF0C\u8EAB\u6CD5\u98D8\u5FFD\uFF0C\u50CF\u4E00\u9635\u4F1A\u8F6C\u5F2F\u7684\u70DF\u3002",url:"assets/296b0e37af.webp"},{key:"qingqiu",name:"\u9752\u4E18",tag:"\u539F\u753B",cat:"\u4F1A\u9986",aspect:.759124,intro:"\u9501\u5FA1\u5E08\uFF0C\u80FD\u611F\u5E94\u5929\u660E\u73E0\uFF0C\u6CD5\u5B9D\u300C\u65B9\u5BF8\u76D2\u300D\u66FE\u628A\u963F\u6839\u4E00\u884C\u56F0\u4F4F\u3002",url:"assets/3647bf695c.webp"},{key:"shanxin",name:"\u5C71\u65B0",tag:"\u539F\u753B",cat:"\u4E3B\u89D2",aspect:.546763,intro:"\u5C0F\u767D\u7684\u540C\u684C\uFF0C\u6A59\u53D1\u53CC\u9A6C\u5C3E\uFF0C\u6E38\u620F\u9AD8\u73A9\u3002\u517B\u732B\u7687\u53D7\uFF0C\u7761\u76F8\u60CA\u4EBA\u3002",url:"assets/e95b6edc17.webp"},{key:"fuxiansheng",name:"\u5E9C\u5148\u751F",tag:"\u539F\u753B",cat:"\u4F1A\u9986",aspect:.937255,intro:"\u4F1A\u9986\u957F\u8001\uFF0C\u672C\u4F53\u662F\u731B\u517D\uFF0C\u4E00\u722A\u5B50\u80FD\u628A\u5730\u62CD\u51FA\u5751\u3002",url:"assets/59ed220399.webp"}];var dA={xiaohei:{cat:"\u4E3B\u89D2",intro:"\u7F57\u5C0F\u9ED1\u672C\u9ED1\u3002\u5C3E\u5DF4\u662F\u8EAB\u957F\u7684\u4E24\u500D\uFF0C\u80FD\u53D8\u7FC5\u8180\u3001\u80FD\u5206\u88C2\u6210\u9ED1\u54BB\uFF0C\u53EA\u8BA4\u8BC6 32 \u4E2A\u5B57\u3002"},xiaobai:{cat:"\u4E3B\u89D2",intro:"\u628A\u5C0F\u9ED1\u6361\u56DE\u5BB6\u7684\u5C0F\u59D1\u5A18\u3002\u6709\u602A\u529B\uFF0C\u9047\u4E8B\u6BD4\u5927\u4EBA\u8FD8\u7A33\u3002"},agen:{cat:"\u4E3B\u89D2",intro:"\u5C0F\u767D\u7684\u5802\u54E5\uFF0C\u4E61\u4E0B\u8001\u5BB6\u90A3\u4F4D\u3002\u7B11\u8D77\u6765\u5F88\u677E\uFF0C\u52A8\u8D77\u624B\u6765\u662F\u53E6\u4E00\u526F\u6837\u5B50\u3002"},wuxian:{cat:"\u4E3B\u89D2",intro:"\u5996\u7075\u4F1A\u9986\u6700\u5F3A\u7684\u6267\u884C\u8005\uFF0C\u5C0F\u9ED1\u4E0E\u9E7F\u91CE\u7684\u5E08\u7236\u3002\u8BDD\u5C11\uFF0C\u51FA\u624B\u5C31\u662F\u7ED3\u675F\u3002"},huangshou:{cat:"\u4E3B\u89D2",intro:"\u5C71\u65B0\u6361\u56DE\u6765\u7684\u7070\u732B\u7687\u53D7\uFF0C\u5C0F\u9ED1\u5728\u4EBA\u7C7B\u4E16\u754C\u7684\u7B2C\u4E00\u4E2A\u540C\u7C7B\u670B\u53CB\u3002"},heixiu:{cat:"\u4E3B\u89D2",intro:"\u5C0F\u9ED1\u5C3E\u5DF4\u5206\u88C2\u51FA\u7684\u5C0F\u5206\u8EAB\uFF0C\u5706\u6EDA\u6EDA\u4E00\u53EA\uFF0C\u4F1A\u81EA\u5DF1\u8DD1\u4F1A\u81EA\u5DF1\u95F9\u3002"},bidiu:{cat:"\u4E3B\u89D2",intro:"\u56E2\u5B50\u4E00\u6837\u7684\u5C0F\u5996\u7CBE\uFF0C\u4E00\u53E3\u80FD\u628A\u4E1C\u897F\u541E\u4E0B\u53BB\uFF0C\u8DDF\u7740\u963F\u6839\u6DF7\u3002"},fengxi:{cat:"\u5996\u7CBE",intro:"\u5BB6\u56ED\u88AB\u4EBA\u7C7B\u780D\u6389\u7684\u90A3\u4E00\u4E2A\u3002\u4ED6\u8981\u7684\u4E0D\u662F\u8C08\u5224\uFF0C\u662F\u4E00\u7247\u81EA\u5DF1\u7684\u68EE\u6797\u3002"},xuanli:{cat:"\u5996\u7CBE",intro:"\u7384\u79BB\uFF0C\u672C\u4F53\u662F\u7075\u7269\uFF0C\u88AB\u963F\u6839\u62A4\u7740\uFF0C\u813E\u6C14\u6BD4\u4F53\u578B\u5927\u5F97\u591A\u3002"},luye:{cat:"\u5996\u7CBE",intro:"\u5C0F\u9ED1\u7684\u5E08\u4F84\uFF0C\u8DDF\u7740\u65E0\u9650\u8DD1\u8FC7\u4E00\u6BB5\u8DEF\u3002\u773C\u795E\u51B7\uFF0C\u5200\u66F4\u5FEB\u3002"},daji:{cat:"\u4F1A\u9986",intro:"\u5996\u7075\u4F1A\u9986\u7684\u6267\u884C\u8005\uFF0C\u4E00\u8EAB\u7EA2\u9ED1\u52B2\u88C5\uFF0C\u529E\u8D77\u4E8B\u6765\u5E72\u8106\u5229\u843D\u3002"},diting:{cat:"\u4F1A\u9986",intro:"\u8C1B\u542C\uFF0C441 \u5C81\uFF0C\u5996\u7075\u4F1A\u9986\u6700\u5F3A\u7684\u6267\u884C\u8005\u4E4B\u4E00\u3002\u5E38\u66FF\u8001\u541B\u8DD1\u6F2B\u5C55\u3002"},ruoshui:{cat:"\u4F1A\u9986",intro:"\u72D0\u5996\uFF0C\u4F1A\u9986\u6267\u884C\u8005\uFF0C\u9E20\u8001\u7684\u5F92\u5F1F\u3002\u5D07\u62DC\u65E0\u9650\uFF0C\u559C\u6B22\u4EBA\u7C7B\u7684\u5C0F\u73A9\u610F\u513F\u3002"},panjing:{cat:"\u4F1A\u9986",intro:"\u9F99\u6E38\u4F1A\u9986\u9986\u957F\uFF0C\u8D1F\u8D23\u4E0E\u4EBA\u7C7B\u4EA4\u6D89\u3002\u62C4\u62D0\u3001\u6234\u773C\u955C\uFF0C\u8EAB\u8FB9\u8DDF\u7740\u4E94\u5C3E\u767D\u9E1F\u3002"},fireheix:{cat:"\u4E3B\u89D2",intro:"\u5996\u7075\u7C3F\u5361\u7ED8\u91CC\u7684\u517D\u5F62\u5C0F\u9ED1\uFF1A\u5706\u5934\u3001\u80CC\u5E26\u9CDE\u523A\uFF0C\u4E00\u53E3\u706B\u55B7\u5F97\u53C8\u76F4\u53C8\u7A33\u3002"},panjing_sheet:{cat:"\u8BBE\u5B9A",intro:"\u5B98\u65B9\u4EBA\u7269\u8BBE\u5B9A\u7A3F\uFF1A\u4E94\u5C3E\u767D\u9E1F\u3001\u6CD5\u6756\u3001\u8033\u5760\u4E0E\u4E24\u5957\u6B63\u88C5\uFF0C\u9986\u957F\u7684\u7EC6\u8282\u90FD\u5728\u8FD9\u91CC\u3002"},fengxi_art:{cat:"\u5996\u7CBE",intro:"\u5750\u5728\u6811\u4E0A\u9017\u5F04\u5C0F\u5996\u7CBE\u7684\u98CE\u606F\u3002\u8FD9\u4E00\u523B\u4ED6\u8FD8\u6CA1\u51B3\u5B9A\u8981\u6BC1\u6389\u4EC0\u4E48\u3002"},nezha_draft:{cat:"\u8BBE\u5B9A",intro:"\u4F1A\u9986\u521B\u59CB\u4EBA\u4E4B\u4E00\uFF0C\u7A7F\u5F97\u6BD4\u8C01\u90FD\u65F6\u9AE6\u3002\u624B\u7A3F\u91CC\u662F\u5F69\u8272\u6210\u7A3F\u4E0E\u7EBF\u7A3F\u7684\u5BF9\u7167\u3002"},elders:{cat:"\u8BBE\u5B9A",intro:"\u5341\u4F4D\u4F1A\u9986\u957F\u8001\u7684\u5B98\u65B9\u8BBE\u5B9A\u7FA4\u50CF\uFF1A\u767D\u53D1\u8001\u8005\u3001\u7EA2\u8863\u5DE8\u6C49\u3001\u9752\u89D2\u5C11\u5E74\u2026\u2026\u5404\u9986\u7684\u5E95\u724C\u3002"},yaoguai:{cat:"\u8BBE\u5B9A",intro:"\u516D\u6392\u4E09\u5341\u4F59\u4F4D\u5996\u7CBE\u7684\u89D2\u8272\u8BBE\u5B9A\u603B\u8868\uFF0C\u4ECE\u4F1A\u9986\u6267\u4E8B\u5230\u5E02\u4E95\u5C0F\u5996\uFF0C\u4E00\u4E00\u5728\u518C\u3002"},sheet_1:{cat:"\u8BBE\u5B9A",intro:"\u5996\u7CBE\u7FA4\u50CF\u8BBE\u5B9A\u7A3F\uFF0C\u56DB\u884C\u5341\u4F59\u4F4D\u89D2\u8272\uFF0C\u8FDE\u670D\u9970\u82B1\u7EB9\u90FD\u753B\u5168\u4E86\u3002"},sheet_2:{cat:"\u8BBE\u5B9A",intro:"\u4F1A\u9986\u5996\u7CBE\u7FA4\u50CF\uFF0C\u9EC4\u8910\u7EBF\u7A3F\u98CE\uFF0C\u770B\u5F97\u51FA\u6BCF\u4E2A\u4EBA\u7269\u7684\u4F53\u6001\u5DEE\u5F02\u3002"},sheet_3:{cat:"\u8BBE\u5B9A",intro:"\u54EA\u5412\u7684\u4EBA\u7269\u8BBE\u5B9A\uFF1A\u591A\u59FF\u6001\u5BF9\u7167\uFF0C\u7EBF\u7A3F\u4E0E\u4E0A\u8272\u5E76\u6392\u3002"},sheet_4:{cat:"\u8BBE\u5B9A",intro:"\u9E7F\u91CE\u7684\u5B98\u65B9\u8BBE\u5B9A\uFF1A\u8DEA\u59FF\u4E0E\u7AD9\u59FF\u4E24\u7248\uFF0C\u6B66\u5668\u4E0E\u62AB\u98CE\u7EC6\u8282\u9F50\u5168\u3002"},sheet_5:{cat:"\u8BBE\u5B9A",intro:"\u5C0F\u9ED1\u7684\u4EBA\u7269\u8BBE\u8BA1\u7A3F\uFF0C\u732B\u5F62\u4E0E\u4EBA\u5F62\u3001\u8868\u60C5\u4E0E\u52A8\u4F5C\u4E00\u9875\u770B\u5B8C\u3002"}},ca=[["\u7F57\u5C0F\u9ED1","\u4E3B\u89D2","\u732B\u5996\uFF0C6\u219210 \u5C81\u3002\u7A7A\u95F4\u7CFB\xB7\u4F20\u9001\uFF0C\u5FA1\u7075\u7CFB\xB7\u91D1\uFF0C\u9886\u57DF\u5DF2\u5931\u3002"],["\u7F57\u5C0F\u767D","\u4E3B\u89D2","\u5C0F\u9ED1\u7684\u4E3B\u4EBA\uFF0C\u602A\u529B\u5C11\u5973\uFF0C\u9047\u5230\u5371\u9669\u53CD\u800C\u6700\u9547\u5B9A\u3002"],["\u963F\u6839","\u4E3B\u89D2","\u5C0F\u767D\u7684\u5802\u54E5\uFF0C\u4E61\u4E0B\u8001\u5BB6\u7684\u5B88\u62A4\u8005\u3002"],["\u5C71\u65B0","\u4E3B\u89D2","\u5C0F\u767D\u7684\u540C\u684C\uFF0C\u6A59\u53D1\u53CC\u9A6C\u5C3E\uFF0C\u6E38\u620F\u9AD8\u73A9\uFF0C\u517B\u732B\u7687\u53D7\u3002"],["\u7687\u53D7","\u4E3B\u89D2","\u5C71\u65B0\u6361\u56DE\u7684\u7070\u732B\uFF0C\u5C0F\u9ED1\u7684\u732B\u754C\u670B\u53CB\u3002"],["\u6BD4\u4E22","\u4E3B\u89D2","\u56E2\u5B50\u5C0F\u5996\u7CBE\uFF0C\u98DF\u91CF\u60CA\u4EBA\u3002"],["\u9ED1\u54BB","\u4E3B\u89D2","\u5C0F\u9ED1\u7684\u5206\u8EAB\uFF0C\u8D8A\u5F3A\u5206\u5F97\u8D8A\u591A\u3002"],["\u65E0\u9650","\u4E3B\u89D2","\u4F1A\u9986\u6700\u5F3A\u6267\u884C\u8005\uFF0C\u5C0F\u9ED1\u7684\u5E08\u7236\u3002"],["\u8001\u541B","\u4F1A\u9986","\u4F1A\u9986\u521B\u59CB\u4EBA\u4E4B\u4E00\uFF0C\u5929\u660E\u73E0\u7684\u4E3B\u4EBA\uFF0C\u5E38\u5E74\u95ED\u5173\u3002"],["\u8C1B\u542C","\u4F1A\u9986","441 \u5C81\uFF0C\u6700\u5F3A\u6267\u884C\u8005\uFF0C\u66FF\u8001\u541B\u8DD1\u6F2B\u5C55\u3002"],["\u54EA\u5412","\u4F1A\u9986","\u4F1A\u9986\u521B\u59CB\u4EBA\u4E4B\u4E00\uFF0C\u7231\u79D1\u6280\u3001\u7231\u6E38\u620F\uFF0C\u7A7F\u5F97\u6700\u6F6E\u3002"],["\u9E20\u8001","\u4F1A\u9986","\u4F1A\u9986\u6267\u884C\u8005\uFF0C\u8F88\u5206\u6781\u9AD8\uFF0C\u6D1E\u5E9C\u88AB\u5F00\u53D1\u6210\u666F\u533A\u4E5F\u4E0D\u607C\u3002"],["\u82E5\u6C34","\u4F1A\u9986","\u72D0\u5996\u6267\u884C\u8005\uFF0C\u9E20\u8001\u5F92\u5F1F\uFF0C\u5D07\u62DC\u65E0\u9650\u3002"],["\u9752\u4E18","\u4F1A\u9986","\u9501\u5FA1\u5E08\uFF0C\u80FD\u611F\u5E94\u5929\u660E\u73E0\uFF0C\u6301\u6CD5\u5B9D\u300C\u65B9\u5BF8\u76D2\u300D\u3002"],["\u5361\u91CC","\u4F1A\u9986","\u7075\u6EAA\u4F1A\u9986\u9986\u957F\uFF0C\u9760\u50AC\u751F\u6811\u6728\u505A\u751F\u610F\u3002"],["\u79C3\u8D1D","\u4F1A\u9986","\u7075\u6EAA\u4F1A\u9986\u9986\u957F\u52A9\u7406\uFF0C\u8D1F\u8D23\u63A5\u5F85\uFF0C\u8C26\u548C\u4F18\u96C5\u3002"],["\u6F58\u9756","\u4F1A\u9986","\u9F99\u6E38\u4F1A\u9986\u9986\u957F\uFF0C\u8D1F\u8D23\u4E0E\u4EBA\u7C7B\u5916\u4EA4\u3002"],["\u5927\u5409","\u4F1A\u9986","\u4F1A\u9986\u6267\u884C\u8005\uFF0C\u7EA2\u9ED1\u52B2\u88C5\u3002"],["\u9152\u4ED9","\u4F1A\u9986","\u4F1A\u9986\u957F\u8001\uFF0C\u9152\u846B\u82A6\u4E0D\u79BB\u624B\u3002"],["\u7834\u8001","\u4F1A\u9986","\u4F1A\u9986\u957F\u8001\uFF0C\u813E\u6C14\u51B2\uFF0C\u62F3\u5934\u786C\u3002"],["\u5E9C\u5148\u751F","\u4F1A\u9986","\u4F1A\u9986\u957F\u8001\uFF0C\u7BA1\u7740\u4E00\u644A\u5B50\u7410\u4E8B\u3002"],["\u5343\u9488","\u4F1A\u9986","\u4F1A\u9986\u957F\u8001\uFF0C\u9488\u6CD5\u7EC6\u5BC6\u3002"],["\u7C89\u672B","\u4F1A\u9986","\u4F1A\u9986\u957F\u8001\uFF0C\u8EAB\u6CD5\u98D8\u5FFD\u3002"],["\u5146\u5CB3","\u4F1A\u9986","\u6267\u884C\u8005\uFF0C\u4E0E\u5929\u4ECB\u4EA4\u597D\uFF0C\u4E0D\u559C\u6B22\u4EBA\u7C7B\u3002"],["\u5929\u4ECB","\u4F1A\u9986","\u6267\u884C\u8005\uFF0C\u4E0E\u5146\u5CB3\u4EA4\u597D\uFF0C\u540C\u6837\u5BF9\u4EBA\u7C7B\u51B7\u6DE1\u3002"],["\u9E7F\u91CE","\u5996\u7CBE","\u5C0F\u9ED1\u7684\u5E08\u4F84\uFF0C\u5200\u5FEB\u8BDD\u5C11\u3002"],["\u98CE\u606F","\u5996\u7CBE","\u79BB\u5C9B\u7EC4\u9996\u9886\uFF0C\u4E3A\u5931\u53BB\u7684\u68EE\u6797\u53CD\u6297\u4EBA\u7C7B\u3002"],["\u865A\u6DEE","\u5996\u7CBE","\u51B0\u7CFB\uFF0C\u66FE\u662F\u9F99\u6E38\u7B2C\u4E00\u5996\u7CBE\uFF0C\u79BB\u5C9B\u7EC4\u6700\u5E74\u957F\u3002"],["\u6D1B\u7AF9","\u5996\u7CBE","\u6728\u7CFB\uFF0C\u98CE\u606F\u540C\u4F34\uFF0C\u4E0D\u8D5E\u540C\u4ED6\u7684\u505A\u6CD5\u3002"],["\u5929\u864E","\u5996\u7CBE","\u98CE\u606F\u540C\u4F34\uFF0C\u79BB\u5C9B\u7EC4\u56DB\u4EBA\u4E4B\u4E00\u3002"],["\u7384\u79BB","\u5996\u7CBE","\u963F\u6839\u8EAB\u8FB9\u7684\u7075\u7269\uFF0C\u813E\u6C14\u5927\u4E8E\u4F53\u578B\u3002"],["\u674E\u6E05\u51DD","\u5996\u7CBE","\u6E05\u51DD\u4ED9\u5B50\uFF0C\u8001\u541B\u7684\u5F92\u5F1F\uFF0C\u5929\u751F\u7684\u6CBB\u6108\u7CFB\u3002"],["\u963F\u8D6B","\u5996\u7CBE","\u98CE\u606F\u624B\u4E0B\uFF0C\u80FD\u529B\u300C\u5080\u5121\u300D\uFF0C\u5730\u94C1\u4E00\u6218\u7684\u4E3B\u529B\u3002"],["\u963F\u5472","\u5996\u7CBE","\u4F1A\u9986\u91CC\u8BDD\u6700\u591A\u7684\u90A3\u7C7B\u5996\u7CBE\u3002"],["\u5E55\u65AF","\u5996\u7CBE","\u4E0E\u963F\u6839\u3001\u963F\u5472\u4E00\u540C\u884C\u52A8\u7684\u5C0F\u961F\u6210\u5458\u3002"],["\u5C0F\u9ED1\uFF08\u5E7C\u5E74\uFF09","\u4E3B\u89D2","\u521A\u79BB\u5F00\u68EE\u6797\u65F6\u7684\u5C0F\u9ED1\uFF0C\u53EA\u4F1A\u62A4\u4F4F\u81EA\u5DF1\u3002"],["\u4F1A\u9986\u5996\u7CBE","\u7FA4\u50CF","\u767B\u8BB0\u3001\u6267\u6CD5\u3001\u5F00\u5E97\u3001\u9001\u5FEB\u9012\u2014\u2014\u5996\u5728\u4EBA\u95F4\u7684\u4E00\u6574\u5957\u751F\u6D3B\u3002"],["\u4F1A\u9986\u957F\u8001","\u7FA4\u50CF","\u5404\u5206\u9986\u7684\u6700\u9AD8\u51B3\u7B56\u8005\uFF0C\u7535\u5F71\u4E2D\u6700\u6C89\u9ED8\u7684\u4E00\u6392\u4EBA\u3002"],["\u53F6\u5B50","\u5996\u7CBE","\u98CE\u606F\u7684\u540C\u4F34\uFF0C\u571F\u7CFB\u3002\u7535\u5F71\u91CC\u51FA\u573A\u4E0D\u591A\uFF0C\u9020\u578B\u5F88\u5E72\u51C0\u3002"],["\u963F\u9F99","\u5996\u7CBE","\u8BBE\u5B9A\u96C6\u91CC\u7684\u4E00\u4F4D\u5996\u7CBE\uFF0C\u9E7F\u89D2\u3001\u517D\u9AA8\u9762\u5177\uFF0C\u4F53\u683C\u58EE\u3002"],["\u51A0\u8431","\u4F1A\u9986","\u4F1A\u9986\u7684\u5BF9\u63A5\u4EBA\u5458\uFF0C\u8D1F\u8D23\u7ED9\u521A\u51FA\u72F1\u7684\u79BB\u5C9B\u7EC4\u5B89\u6392\u53BB\u5904\u3002"],["\u82B1\u8F6E","\u5996\u7CBE","\u5934\u9876\u4E00\u6735\u5927\u82B1\uFF0C\u4F1A\u9986\u91CC\u7684\u8001\u8D44\u5386\uFF0C\u7B11\u8D77\u6765\u5F88\u548C\u6C14\u3002"],["\u9F99\u8001","\u5996\u7CBE","\u4F1A\u9986\u957F\u8001\u4E4B\u4E00\uFF0C\u4EBA\u5F62\u4E0E\u9F99\u5F62\u4E24\u5957\u8BBE\u5B9A\u3002"],["\u6D85\u5E15","\u5996\u7CBE","\u98DF\u4EBA\u8C79\uFF0C\u706B\u7CFB\u3002\u52A8\u753B\u7EC4\u516C\u8BA4\u6700\u96BE\u753B\u7684\u89D2\u8272\u3002"],["\u4E5E\u5CF0","\u5996\u7CBE","\u6234\u58A8\u955C\u3001\u630E\u90AE\u5305\u7684\u8001\u54E5\uFF0C\u4E00\u809A\u5B50\u6545\u4E8B\u3002"],["\u9038\u98CE","\u5996\u7CBE","\u767D\u5934\u53D1\u7684\u5C11\u5E74\u5996\u7CBE\uFF0C\u84DD\u536B\u8863\u914D\u767D\u77ED\u88D9\u3002"],["\u7FBD\u5915","\u5996\u7CBE","\u6F58\u9756\u7684\u4FDD\u9556\uFF0C\u6597\u7B20\u52A0\u80FD\u9762\uFF0C\u9690\u533F\u4E0E\u5F3A\u5316\u7CFB\u3002"],["\u95F5\u5148\u751F","\u5996\u7CBE","\u7231\u62C9\u4E8C\u80E1\u3001\u7231\u559D\u8336\u7684\u8001\u7237\u7237\uFF0C\u80FD\u529B\u88AB\u593A\u8D70\u8FC7\u3002"],["\u6BDB\u6BDB","\u5996\u7CBE","\u95F5\u5148\u751F\u7684\u5C0F\u5F92\u5F1F\uFF0C\u6454\u574F\u8FC7\u5E08\u7236\u7684\u8336\u7897\u3002"],["\u5927\u723D","\u5996\u7CBE","\u4F1A\u9986\u7684\u6267\u884C\u8005\uFF0C\u8DD1\u4EFB\u52A1\u524D\u8FD8\u5728\u516C\u56ED\u8BD5\u65B0\u8DD1\u978B\u3002"]];var Ei=[...Wr.map(s=>({key:s.key,name:s.name,tag:"\u539F\u753B",url:s.url})),...pA].map(s=>{let e=dA[s.key]||{};return{...s,cat:s.cat||e.cat||"\u5996\u7CBE",intro:s.intro||e.intro||""}}),ah=[["all","\u5168\u90E8"],["\u4E3B\u89D2","\u4E3B\u89D2\u56E2"],["\u5996\u7CBE","\u5996\u7CBE"],["\u4F1A\u9986","\u5996\u7075\u4F1A\u9986"],["\u8BBE\u5B9A","\u8BBE\u5B9A\u7A3F"]],dt=null,fA=!1,ha="all",Vs=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),oh=s=>s==="all"?Ei.length:Ei.filter(e=>e.cat===s).length;function ua(s){return(s==="all"?Ei:Ei.filter(t=>t.cat===s)).map((t,i)=>'<figure class="g-card" data-cat="'+t.cat+'" data-tag="'+t.tag+'" data-ar="'+((t.aspect||.75)<.95?"p":"w")+'"><button class="g-shot" type="button" aria-label="\u653E\u5927\u67E5\u770B '+Vs(t.name)+'"><img src="'+t.url+'" alt="'+Vs(t.name)+'" loading="'+(i<6?"eager":"lazy")+'" decoding="async"><span class="g-zoom">\u653E\u5927</span></button><figcaption><div class="g-name"><b>'+Vs(t.name)+'</b><span class="g-pill">'+t.tag+'</span></div><p class="g-intro">'+Vs(t.intro)+"</p></figcaption></figure>").join("")}function Ah(){return'<div class="g-roster">'+ca.map(([s,e,t])=>'<article class="g-row"><div class="g-row-h"><b>'+Vs(s)+'</b><span class="g-pill">'+e+"</span></div><p>"+Vs(t)+"</p></article>").join("")+"</div>"}function lh(){dt=document.createElement("div"),dt.id="gallery",dt.setAttribute("aria-hidden","true"),dt.innerHTML='<div class="g-backdrop"></div><div class="g-panel" role="dialog" aria-label="\u89D2\u8272\u56FE\u9274"><header class="g-head"><div><p class="g-kicker">THE LEGEND OF HEI</p><h2>\u89D2\u8272\u56FE\u9274</h2><p class="g-sub">'+Ei.length+" \u5F20\u5B98\u65B9\u56FE \xB7 \u539F\u753B "+Ei.filter(i=>i.tag==="\u539F\u753B").length+" / \u8BBE\u5B9A\u7A3F "+Ei.filter(i=>i.tag==="\u8BBE\u5B9A\u7A3F").length+" / \u63D2\u753B "+Ei.filter(i=>i.tag==="\u63D2\u753B").length+" \xB7 \u540D\u5F55 "+ca.length+' \u4EBA</p><nav class="g-tabs"><button class="g-tab on" data-tab="art" type="button">\u539F\u753B\u56FE\u9274</button><button class="g-tab" data-tab="roster" type="button">\u5168\u5458\u540D\u5F55</button></nav></div><button class="g-close" aria-label="\u5173\u95ED\u56FE\u9274"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 2l10 10M12 2L2 12"/></svg></button></header><div class="g-filters">'+ah.map(([i,r])=>'<button class="g-chip'+(i==="all"?" on":"")+'" data-cat="'+i+'" type="button">'+r+"<i>"+oh(i)+"</i></button>").join("")+'</div><div class="g-body"><div class="g-grid">'+ua("all")+"</div></div></div>",document.body.appendChild(dt);let s=dt.querySelector(".g-body"),e=dt.querySelector(".g-filters");dt.querySelector(".g-close").addEventListener("click",ga),dt.querySelector(".g-backdrop").addEventListener("click",ga),dt.querySelectorAll(".g-tab").forEach(i=>i.addEventListener("click",()=>{if(i.classList.contains("on"))return;dt.querySelectorAll(".g-tab").forEach(n=>n.classList.toggle("on",n===i));let r=i.dataset.tab==="art";e.style.display=r?"":"none",s.innerHTML=r?'<div class="g-grid">'+ua(ha)+"</div>":Ah(),s.scrollTop=0,r&&t()})),e.querySelectorAll(".g-chip").forEach(i=>i.addEventListener("click",()=>{ha=i.dataset.cat,e.querySelectorAll(".g-chip").forEach(r=>r.classList.toggle("on",r===i)),s.innerHTML='<div class="g-grid">'+ua(ha)+"</div>",s.scrollTop=0,t()}));function t(){s.querySelectorAll(".g-shot").forEach(i=>{i.addEventListener("click",()=>{let r=i.closest(".g-card"),n=r.querySelector("img"),a=r.querySelector(".g-intro");ch(n.getAttribute("src"),n.alt,a?a.textContent:"")})})}t(),document.addEventListener("keydown",i=>{if(i.key!=="Escape"||!dt.classList.contains("open"))return;let r=dt.querySelector(".g-lightbox");r?r.remove():ga()}),fA=!0}function ch(s,e,t){dt.querySelectorAll(".g-lightbox").forEach(r=>r.remove());let i=document.createElement("div");i.className="g-lightbox",i.innerHTML='<div class="g-lb-card"><img src="'+s+'" alt="'+e+'"><div class="g-lb-txt"><b>'+e+"</b><p>"+t+'</p></div><button class="g-lb-x" aria-label="\u5173\u95ED\u5927\u56FE">\xD7</button></div>',i.addEventListener("click",r=>{(r.target===i||r.target.closest(".g-lb-x"))&&i.remove()}),dt.querySelector(".g-panel").appendChild(i)}function hh(){fA||lh(),dt.classList.add("open"),dt.setAttribute("aria-hidden","false"),document.documentElement.classList.add("gallery-open")}function ga(){dt&&(dt.classList.remove("open"),dt.setAttribute("aria-hidden","true"),document.documentElement.classList.remove("gallery-open"))}function EA(){let s=document.querySelector("#info-link");if(!s)return;let e=document.createElement("button");e.id="gallery-link",e.type="button",e.className="info-link",e.setAttribute("aria-label","\u6253\u5F00\u89D2\u8272\u56FE\u9274"),e.innerHTML='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><rect x="1.6" y="1.6" width="5.2" height="5.2" rx="1.2"/><rect x="9.2" y="1.6" width="5.2" height="5.2" rx="1.2"/><rect x="1.6" y="9.2" width="5.2" height="5.2" rx="1.2"/><rect x="9.2" y="9.2" width="5.2" height="5.2" rx="1.2"/></svg><span>\u89D2\u8272\u56FE\u9274</span><i>'+Ei.length+"</i>",e.addEventListener("click",i=>{i.preventDefault(),i.stopPropagation(),hh()});let t=document.createElement("div");t.className="top-right",s.parentNode.insertBefore(t,s),t.appendChild(e),t.appendChild(s)}var uh=0,VA=1,gh=2;var Xl=1,ph=2,xi=3,pi=0,qt=1,It=2;var Pi=0,qs=1,mA=2,IA=3,CA=4,dh=5,es=100,fh=101,Eh=102,vA=103,xA=104,Vh=200,mh=201,Ih=202,Ch=203,Na=204,Ha=205,vh=206,xh=207,Bh=208,Mh=209,Sh=210,Rh=211,wh=212,yh=213,Yh=214,Uh=0,Qh=1,Gh=2,Cn=3,Fh=4,Kh=5,zh=6,Dh=7,_l=0,Ph=1,Oh=2,Oi=0,qh=1,Th=2,bh=3,No=4,Wh=5,kh=6;var $l=300,ks=301,js=302,Za=303,Xa=304,Hn=306,_a=1e3,si=1001,$a=1002,Rt=1003,BA=1004;var pa=1005;var lt=1006,jh=1007;var As=1008;var qi=1009,Jh=1010,Lh=1011,Ho=1012,ec=1013,zi=1014,Di=1015,pr=1016,tc=1017,ic=1018,ns=1020,Nh=1021,ri=1023,Hh=1024,Zh=1025,as=1026,Js=1027,Xh=1028,sc=1029,_h=1030,rc=1031,nc=1033,da=33776,fa=33777,Ea=33778,Va=33779,MA=35840,SA=35841,RA=35842,wA=35843,ac=36196,yA=37492,YA=37496,UA=37808,QA=37809,GA=37810,FA=37811,KA=37812,zA=37813,DA=37814,PA=37815,OA=37816,qA=37817,TA=37818,bA=37819,WA=37820,kA=37821,ma=36492,jA=36494,JA=36495,$h=36283,LA=36284,NA=36285,HA=36286;var vn=2300,xn=2301,Ia=2302,ZA=2400,XA=2401,_A=2402;var oc=3e3,os=3001,eu=3200,tu=3201,Ac=0,iu=1,Zt="",st="srgb",Si="srgb-linear",Zo="display-p3",Zn="display-p3-linear",Bn="linear",rt="srgb",Mn="rec709",Sn="p3";var ms=7680;var $A=519,su=512,ru=513,nu=514,lc=515,au=516,ou=517,Au=518,lu=519,el=35044;var tl="300 es",eo=1035,Mi=2e3,Rn=2001,bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,n=i.length;r<n;r++)i[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],il=1234567,Ts=Math.PI/180,dr=180/Math.PI;function Es(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[s&255]+Yt[s>>8&255]+Yt[s>>16&255]+Yt[s>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function mt(s,e,t){return Math.max(e,Math.min(t,s))}function Xo(s,e){return(s%e+e)%e}function cu(s,e,t,i,r){return i+(s-e)*(r-i)/(t-e)}function hu(s,e,t){return s!==e?(t-s)/(e-s):0}function Ar(s,e,t){return(1-t)*s+t*e}function uu(s,e,t,i){return Ar(s,e,1-Math.exp(-t*i))}function gu(s,e=1){return e-Math.abs(Xo(s,e*2)-e)}function pu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function du(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function fu(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Eu(s,e){return s+Math.random()*(e-s)}function Vu(s){return s*(.5-Math.random())}function mu(s){s!==void 0&&(il=s);let e=il+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Iu(s){return s*Ts}function Cu(s){return s*dr}function to(s){return(s&s-1)===0&&s!==0}function vu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function wn(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function xu(s,e,t,i,r){let n=Math.cos,a=Math.sin,o=n(t/2),A=a(t/2),c=n((e+i)/2),l=a((e+i)/2),h=n((e-i)/2),u=a((e-i)/2),g=n((i-e)/2),f=a((i-e)/2);switch(r){case"XYX":s.set(o*l,A*h,A*u,o*c);break;case"YZY":s.set(A*u,o*l,A*h,o*c);break;case"ZXZ":s.set(A*h,A*u,o*l,o*c);break;case"XZX":s.set(o*l,A*f,A*g,o*c);break;case"YXY":s.set(A*g,o*l,A*f,o*c);break;case"ZYZ":s.set(A*f,A*g,o*l,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function zs(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var cc={DEG2RAD:Ts,RAD2DEG:dr,generateUUID:Es,clamp:mt,euclideanModulo:Xo,mapLinear:cu,inverseLerp:hu,lerp:Ar,damp:uu,pingpong:gu,smoothstep:pu,smootherstep:du,randInt:fu,randFloat:Eu,randFloatSpread:Vu,seededRandom:mu,degToRad:Iu,radToDeg:Cu,isPowerOfTwo:to,ceilPowerOfTwo:vu,floorPowerOfTwo:wn,setQuaternionFromProperEuler:xu,normalize:Ft,denormalize:zs},ee=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),n=this.x-e.x,a=this.y-e.y;return this.x=n*i-a*r+e.x,this.y=n*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class s{constructor(e,t,i,r,n,a,o,A,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,a,o,A,c)}set(e,t,i,r,n,a,o,A,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=n,l[5]=A,l[6]=i,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,n=this.elements,a=i[0],o=i[3],A=i[6],c=i[1],l=i[4],h=i[7],u=i[2],g=i[5],f=i[8],V=r[0],d=r[3],p=r[6],m=r[1],E=r[4],I=r[7],w=r[2],M=r[5],B=r[8];return n[0]=a*V+o*m+A*w,n[3]=a*d+o*E+A*M,n[6]=a*p+o*I+A*B,n[1]=c*V+l*m+h*w,n[4]=c*d+l*E+h*M,n[7]=c*p+l*I+h*B,n[2]=u*V+g*m+f*w,n[5]=u*d+g*E+f*M,n[8]=u*p+g*I+f*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],o=e[5],A=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-i*n*l+i*o*A+r*n*c-r*a*A}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],o=e[5],A=e[6],c=e[7],l=e[8],h=l*a-o*c,u=o*A-l*n,g=c*n-a*A,f=t*h+i*u+r*g;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/f;return e[0]=h*V,e[1]=(r*c-l*i)*V,e[2]=(o*i-r*a)*V,e[3]=u*V,e[4]=(l*t-r*A)*V,e[5]=(r*n-o*t)*V,e[6]=g*V,e[7]=(i*A-c*t)*V,e[8]=(a*t-i*n)*V,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,n,a,o){let A=Math.cos(n),c=Math.sin(n);return this.set(i*A,i*c,-i*(A*a+c*o)+a+e,-r*c,r*A,-r*(-c*a+A*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ca=new ke;function hc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bu(){let s=fr("canvas");return s.style.display="block",s}var sl={};function lr(s){s in sl||(sl[s]=!0,console.warn(s))}var rl=new ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),nl=new ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),kr={[Si]:{transfer:Bn,primaries:Mn,toReference:s=>s,fromReference:s=>s},[st]:{transfer:rt,primaries:Mn,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Zn]:{transfer:Bn,primaries:Sn,toReference:s=>s.applyMatrix3(nl),fromReference:s=>s.applyMatrix3(rl)},[Zo]:{transfer:rt,primaries:Sn,toReference:s=>s.convertSRGBToLinear().applyMatrix3(nl),fromReference:s=>s.applyMatrix3(rl).convertLinearToSRGB()}},Mu=new Set([Si,Zn]),_e={enabled:!0,_workingColorSpace:Si,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Mu.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let i=kr[e].toReference,r=kr[t].fromReference;return r(i(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return kr[s].primaries},getTransfer:function(s){return s===Zt?Bn:kr[s].transfer}};function bs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function va(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Is,yn=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Is===void 0&&(Is=fr("canvas")),Is.width=e.width,Is.height=e.height;let i=Is.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let a=0;a<n.length;a++)n[a]=bs(n[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bs(t[i]/255)*255):t[i]=bs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Su=0,Yn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Es(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?n.push(xa(r[a].image)):n.push(xa(r[a]))}else n=xa(r);i.url=n}return t||(e.images[this.uuid]=i),i}};function xa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yn.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ru=0,Tt=class s extends bi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=si,r=si,n=lt,a=As,o=ri,A=qi,c=s.DEFAULT_ANISOTROPY,l=Zt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Es(),this.name="",this.source=new Yn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=n,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=A,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof l=="string"?this.colorSpace=l:(lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=l===os?st:Zt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _a:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case $a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _a:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case $a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===st?os:oc}set encoding(e){lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===os?st:Zt}};Tt.DEFAULT_IMAGE=null,Tt.DEFAULT_MAPPING=$l,Tt.DEFAULT_ANISOTROPY=1;var Et=class s{constructor(e=0,t=0,i=0,r=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,n=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*n,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*n,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*n,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*n,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,n,a=e.elements,o=a[0],A=a[4],c=a[8],l=a[1],h=a[5],u=a[9],g=a[2],f=a[6],V=a[10];if(Math.abs(A-l)<.01&&Math.abs(c-g)<.01&&Math.abs(u-f)<.01){if(Math.abs(A+l)<.1&&Math.abs(c+g)<.1&&Math.abs(u+f)<.1&&Math.abs(o+h+V-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let p=(o+1)/2,m=(h+1)/2,E=(V+1)/2,I=(A+l)/4,w=(c+g)/4,M=(u+f)/4;return p>m&&p>E?p<.01?(i=0,r=.707106781,n=.707106781):(i=Math.sqrt(p),r=I/i,n=w/i):m>E?m<.01?(i=.707106781,r=0,n=.707106781):(r=Math.sqrt(m),i=I/r,n=M/r):E<.01?(i=.707106781,r=.707106781,n=0):(n=Math.sqrt(E),i=w/n,r=M/n),this.set(i,r,n,t),this}let d=Math.sqrt((f-u)*(f-u)+(c-g)*(c-g)+(l-A)*(l-A));return Math.abs(d)<.001&&(d=1),this.x=(f-u)/d,this.y=(c-g)/d,this.z=(l-A)/d,this.w=Math.acos((o+h+V-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends bi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(lr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===os?st:Zt),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:lt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Tt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Yn(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends io{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Un=class extends Tt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var so=class extends Tt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,a,o){let A=i[r+0],c=i[r+1],l=i[r+2],h=i[r+3],u=n[a+0],g=n[a+1],f=n[a+2],V=n[a+3];if(o===0){e[t+0]=A,e[t+1]=c,e[t+2]=l,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=g,e[t+2]=f,e[t+3]=V;return}if(h!==V||A!==u||c!==g||l!==f){let d=1-o,p=A*u+c*g+l*f+h*V,m=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let w=Math.sqrt(E),M=Math.atan2(w,p*m);d=Math.sin(d*M)/w,o=Math.sin(o*M)/w}let I=o*m;if(A=A*d+u*I,c=c*d+g*I,l=l*d+f*I,h=h*d+V*I,d===1-o){let w=1/Math.sqrt(A*A+c*c+l*l+h*h);A*=w,c*=w,l*=w,h*=w}}e[t]=A,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,n,a){let o=i[r],A=i[r+1],c=i[r+2],l=i[r+3],h=n[a],u=n[a+1],g=n[a+2],f=n[a+3];return e[t]=o*f+l*h+A*g-c*u,e[t+1]=A*f+l*u+c*h-o*g,e[t+2]=c*f+l*g+o*u-A*h,e[t+3]=l*f-o*h-A*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,n=e._z,a=e._order,o=Math.cos,A=Math.sin,c=o(i/2),l=o(r/2),h=o(n/2),u=A(i/2),g=A(r/2),f=A(n/2);switch(a){case"XYZ":this._x=u*l*h+c*g*f,this._y=c*g*h-u*l*f,this._z=c*l*f+u*g*h,this._w=c*l*h-u*g*f;break;case"YXZ":this._x=u*l*h+c*g*f,this._y=c*g*h-u*l*f,this._z=c*l*f-u*g*h,this._w=c*l*h+u*g*f;break;case"ZXY":this._x=u*l*h-c*g*f,this._y=c*g*h+u*l*f,this._z=c*l*f+u*g*h,this._w=c*l*h-u*g*f;break;case"ZYX":this._x=u*l*h-c*g*f,this._y=c*g*h+u*l*f,this._z=c*l*f-u*g*h,this._w=c*l*h+u*g*f;break;case"YZX":this._x=u*l*h+c*g*f,this._y=c*g*h+u*l*f,this._z=c*l*f-u*g*h,this._w=c*l*h-u*g*f;break;case"XZY":this._x=u*l*h-c*g*f,this._y=c*g*h-u*l*f,this._z=c*l*f+u*g*h,this._w=c*l*h+u*g*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],n=t[8],a=t[1],o=t[5],A=t[9],c=t[2],l=t[6],h=t[10],u=i+o+h;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(l-A)*g,this._y=(n-c)*g,this._z=(a-r)*g}else if(i>o&&i>h){let g=2*Math.sqrt(1+i-o-h);this._w=(l-A)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(n+c)/g}else if(o>h){let g=2*Math.sqrt(1+o-i-h);this._w=(n-c)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(A+l)/g}else{let g=2*Math.sqrt(1+h-i-o);this._w=(a-r)/g,this._x=(n+c)/g,this._y=(A+l)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,n=e._z,a=e._w,o=t._x,A=t._y,c=t._z,l=t._w;return this._x=i*l+a*o+r*c-n*A,this._y=r*l+a*A+n*o-i*c,this._z=n*l+a*c+i*A-r*o,this._w=a*l-i*o-r*A-n*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,n=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+n*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=n,this;let A=1-o*o;if(A<=Number.EPSILON){let g=1-t;return this._w=g*a+t*this._w,this._x=g*i+t*this._x,this._y=g*r+t*this._y,this._z=g*n+t*this._z,this.normalize(),this}let c=Math.sqrt(A),l=Math.atan2(c,o),h=Math.sin((1-t)*l)/c,u=Math.sin(t*l)/c;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=r*h+this._y*u,this._z=n*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),n=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(n),i*Math.cos(n),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},y=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(al.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*r,this.y=n[1]*t+n[4]*i+n[7]*r,this.z=n[2]*t+n[5]*i+n[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,n=e.elements,a=1/(n[3]*t+n[7]*i+n[11]*r+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*r+n[12])*a,this.y=(n[1]*t+n[5]*i+n[9]*r+n[13])*a,this.z=(n[2]*t+n[6]*i+n[10]*r+n[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,n=e.x,a=e.y,o=e.z,A=e.w,c=2*(a*r-o*i),l=2*(o*t-n*r),h=2*(n*i-a*t);return this.x=t+A*c+a*h-o*l,this.y=i+A*l+o*c-n*h,this.z=r+A*h+n*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r,this.y=n[1]*t+n[5]*i+n[9]*r,this.z=n[2]*t+n[6]*i+n[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,n=e.z,a=t.x,o=t.y,A=t.z;return this.x=r*A-n*o,this.y=n*a-i*A,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new y,al=new Mt,kt=class{constructor(e=new y(1/0,1/0,1/0),t=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=n.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(n,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jr.copy(i.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}let r=e.children;for(let n=0,a=r.length;n<a;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),Jr.subVectors(this.max,ir),Cs.subVectors(e.a,ir),vs.subVectors(e.b,ir),xs.subVectors(e.c,ir),Ui.subVectors(vs,Cs),Qi.subVectors(xs,vs),Hi.subVectors(Cs,xs);let t=[0,-Ui.z,Ui.y,0,-Qi.z,Qi.y,0,-Hi.z,Hi.y,Ui.z,0,-Ui.x,Qi.z,0,-Qi.x,Hi.z,0,-Hi.x,-Ui.y,Ui.x,0,-Qi.y,Qi.x,0,-Hi.y,Hi.x,0];return!Ma(t,Cs,vs,xs,Jr)||(t=[1,0,0,0,1,0,0,0,1],!Ma(t,Cs,vs,xs,Jr))?!1:(Lr.crossVectors(Ui,Qi),t=[Lr.x,Lr.y,Lr.z],Ma(t,Cs,vs,xs,Jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Vi=[new y,new y,new y,new y,new y,new y,new y,new y],ei=new y,jr=new kt,Cs=new y,vs=new y,xs=new y,Ui=new y,Qi=new y,Hi=new y,ir=new y,Jr=new y,Lr=new y,Zi=new y;function Ma(s,e,t,i,r){for(let n=0,a=s.length-3;n<=a;n+=3){Zi.fromArray(s,n);let o=r.x*Math.abs(Zi.x)+r.y*Math.abs(Zi.y)+r.z*Math.abs(Zi.z),A=e.dot(Zi),c=t.dot(Zi),l=i.dot(Zi);if(Math.max(-Math.max(A,c,l),Math.min(A,c,l))>o)return!1}return!0}var wu=new kt,sr=new y,Sa=new y,ai=class{constructor(e=new y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wu.setFromPoints(e).getCenter(i);let r=0;for(let n=0,a=e.length;n<a;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);let t=sr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(sr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(Sa)),this.expandByPoint(sr.copy(e.center).sub(Sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new y,Ra=new y,Nr=new y,Gi=new y,wa=new y,Hr=new y,ya=new y,ls=class{constructor(e=new y,t=new y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ra.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(Ra);let n=e.distanceTo(t)*.5,a=-this.direction.dot(Nr),o=Gi.dot(this.direction),A=-Gi.dot(Nr),c=Gi.lengthSq(),l=Math.abs(1-a*a),h,u,g,f;if(l>0)if(h=a*A-o,u=a*o-A,f=n*l,h>=0)if(u>=-f)if(u<=f){let V=1/l;h*=V,u*=V,g=h*(h+a*u+2*o)+u*(a*h+u+2*A)+c}else u=n,h=Math.max(0,-(a*u+o)),g=-h*h+u*(u+2*A)+c;else u=-n,h=Math.max(0,-(a*u+o)),g=-h*h+u*(u+2*A)+c;else u<=-f?(h=Math.max(0,-(-a*n+o)),u=h>0?-n:Math.min(Math.max(-n,-A),n),g=-h*h+u*(u+2*A)+c):u<=f?(h=0,u=Math.min(Math.max(-n,-A),n),g=u*(u+2*A)+c):(h=Math.max(0,-(a*n+o)),u=h>0?n:Math.min(Math.max(-n,-A),n),g=-h*h+u*(u+2*A)+c);else u=a>0?-n:n,h=Math.max(0,-(a*u+o)),g=-h*h+u*(u+2*A)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ra).addScaledVector(Nr,u),g}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let i=mi.dot(this.direction),r=mi.dot(mi)-i*i,n=e.radius*e.radius;if(r>n)return null;let a=Math.sqrt(n-r),o=i-a,A=i+a;return A<0?null:o<0?this.at(A,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,a,o,A,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),l>=0?(n=(e.min.y-u.y)*l,a=(e.max.y-u.y)*l):(n=(e.max.y-u.y)*l,a=(e.min.y-u.y)*l),i>a||n>r||((n>i||isNaN(i))&&(i=n),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-u.z)*h,A=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,A=(e.min.z-u.z)*h),i>A||o>r)||((o>i||i!==i)&&(i=o),(A<r||r!==r)&&(r=A),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,i,r,n){wa.subVectors(t,e),Hr.subVectors(i,e),ya.crossVectors(wa,Hr);let a=this.direction.dot(ya),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gi.subVectors(this.origin,e);let A=o*this.direction.dot(Hr.crossVectors(Gi,Hr));if(A<0)return null;let c=o*this.direction.dot(wa.cross(Gi));if(c<0||A+c>a)return null;let l=-o*Gi.dot(ya);return l<0?null:this.at(l/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class s{constructor(e,t,i,r,n,a,o,A,c,l,h,u,g,f,V,d){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,a,o,A,c,l,h,u,g,f,V,d)}set(e,t,i,r,n,a,o,A,c,l,h,u,g,f,V,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=n,p[5]=a,p[9]=o,p[13]=A,p[2]=c,p[6]=l,p[10]=h,p[14]=u,p[3]=g,p[7]=f,p[11]=V,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Bs.setFromMatrixColumn(e,0).length(),n=1/Bs.setFromMatrixColumn(e,1).length(),a=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,n=e.z,a=Math.cos(i),o=Math.sin(i),A=Math.cos(r),c=Math.sin(r),l=Math.cos(n),h=Math.sin(n);if(e.order==="XYZ"){let u=a*l,g=a*h,f=o*l,V=o*h;t[0]=A*l,t[4]=-A*h,t[8]=c,t[1]=g+f*c,t[5]=u-V*c,t[9]=-o*A,t[2]=V-u*c,t[6]=f+g*c,t[10]=a*A}else if(e.order==="YXZ"){let u=A*l,g=A*h,f=c*l,V=c*h;t[0]=u+V*o,t[4]=f*o-g,t[8]=a*c,t[1]=a*h,t[5]=a*l,t[9]=-o,t[2]=g*o-f,t[6]=V+u*o,t[10]=a*A}else if(e.order==="ZXY"){let u=A*l,g=A*h,f=c*l,V=c*h;t[0]=u-V*o,t[4]=-a*h,t[8]=f+g*o,t[1]=g+f*o,t[5]=a*l,t[9]=V-u*o,t[2]=-a*c,t[6]=o,t[10]=a*A}else if(e.order==="ZYX"){let u=a*l,g=a*h,f=o*l,V=o*h;t[0]=A*l,t[4]=f*c-g,t[8]=u*c+V,t[1]=A*h,t[5]=V*c+u,t[9]=g*c-f,t[2]=-c,t[6]=o*A,t[10]=a*A}else if(e.order==="YZX"){let u=a*A,g=a*c,f=o*A,V=o*c;t[0]=A*l,t[4]=V-u*h,t[8]=f*h+g,t[1]=h,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=g*h+f,t[10]=u-V*h}else if(e.order==="XZY"){let u=a*A,g=a*c,f=o*A,V=o*c;t[0]=A*l,t[4]=-h,t[8]=c*l,t[1]=u*h+V,t[5]=a*l,t[9]=g*h-f,t[2]=f*h-g,t[6]=o*l,t[10]=V*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yu,e,Yu)}lookAt(e,t,i){let r=this.elements;return bt.subVectors(e,t),bt.lengthSq()===0&&(bt.z=1),bt.normalize(),Fi.crossVectors(i,bt),Fi.lengthSq()===0&&(Math.abs(i.z)===1?bt.x+=1e-4:bt.z+=1e-4,bt.normalize(),Fi.crossVectors(i,bt)),Fi.normalize(),Zr.crossVectors(bt,Fi),r[0]=Fi.x,r[4]=Zr.x,r[8]=bt.x,r[1]=Fi.y,r[5]=Zr.y,r[9]=bt.y,r[2]=Fi.z,r[6]=Zr.z,r[10]=bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,n=this.elements,a=i[0],o=i[4],A=i[8],c=i[12],l=i[1],h=i[5],u=i[9],g=i[13],f=i[2],V=i[6],d=i[10],p=i[14],m=i[3],E=i[7],I=i[11],w=i[15],M=r[0],B=r[4],Y=r[8],C=r[12],x=r[1],F=r[5],K=r[9],N=r[13],G=r[2],D=r[6],J=r[10],j=r[14],P=r[3],b=r[7],L=r[11],H=r[15];return n[0]=a*M+o*x+A*G+c*P,n[4]=a*B+o*F+A*D+c*b,n[8]=a*Y+o*K+A*J+c*L,n[12]=a*C+o*N+A*j+c*H,n[1]=l*M+h*x+u*G+g*P,n[5]=l*B+h*F+u*D+g*b,n[9]=l*Y+h*K+u*J+g*L,n[13]=l*C+h*N+u*j+g*H,n[2]=f*M+V*x+d*G+p*P,n[6]=f*B+V*F+d*D+p*b,n[10]=f*Y+V*K+d*J+p*L,n[14]=f*C+V*N+d*j+p*H,n[3]=m*M+E*x+I*G+w*P,n[7]=m*B+E*F+I*D+w*b,n[11]=m*Y+E*K+I*J+w*L,n[15]=m*C+E*N+I*j+w*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],n=e[12],a=e[1],o=e[5],A=e[9],c=e[13],l=e[2],h=e[6],u=e[10],g=e[14],f=e[3],V=e[7],d=e[11],p=e[15];return f*(+n*A*h-r*c*h-n*o*u+i*c*u+r*o*g-i*A*g)+V*(+t*A*g-t*c*u+n*a*u-r*a*g+r*c*l-n*A*l)+d*(+t*c*h-t*o*g-n*a*h+i*a*g+n*o*l-i*c*l)+p*(-r*o*l-t*A*h+t*o*u+r*a*h-i*a*u+i*A*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],o=e[5],A=e[6],c=e[7],l=e[8],h=e[9],u=e[10],g=e[11],f=e[12],V=e[13],d=e[14],p=e[15],m=h*d*c-V*u*c+V*A*g-o*d*g-h*A*p+o*u*p,E=f*u*c-l*d*c-f*A*g+a*d*g+l*A*p-a*u*p,I=l*V*c-f*h*c+f*o*g-a*V*g-l*o*p+a*h*p,w=f*h*A-l*V*A-f*o*u+a*V*u+l*o*d-a*h*d,M=t*m+i*E+r*I+n*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/M;return e[0]=m*B,e[1]=(V*u*n-h*d*n-V*r*g+i*d*g+h*r*p-i*u*p)*B,e[2]=(o*d*n-V*A*n+V*r*c-i*d*c-o*r*p+i*A*p)*B,e[3]=(h*A*n-o*u*n-h*r*c+i*u*c+o*r*g-i*A*g)*B,e[4]=E*B,e[5]=(l*d*n-f*u*n+f*r*g-t*d*g-l*r*p+t*u*p)*B,e[6]=(f*A*n-a*d*n-f*r*c+t*d*c+a*r*p-t*A*p)*B,e[7]=(a*u*n-l*A*n+l*r*c-t*u*c-a*r*g+t*A*g)*B,e[8]=I*B,e[9]=(f*h*n-l*V*n-f*i*g+t*V*g+l*i*p-t*h*p)*B,e[10]=(a*V*n-f*o*n+f*i*c-t*V*c-a*i*p+t*o*p)*B,e[11]=(l*o*n-a*h*n-l*i*c+t*h*c+a*i*g-t*o*g)*B,e[12]=w*B,e[13]=(l*V*r-f*h*r+f*i*u-t*V*u-l*i*d+t*h*d)*B,e[14]=(f*o*r-a*V*r-f*i*A+t*V*A+a*i*d-t*o*d)*B,e[15]=(a*h*r-l*o*r+l*i*A-t*h*A-a*i*u+t*o*u)*B,this}scale(e){let t=this.elements,i=e.x,r=e.y,n=e.z;return t[0]*=i,t[4]*=r,t[8]*=n,t[1]*=i,t[5]*=r,t[9]*=n,t[2]*=i,t[6]*=r,t[10]*=n,t[3]*=i,t[7]*=r,t[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),n=1-i,a=e.x,o=e.y,A=e.z,c=n*a,l=n*o;return this.set(c*a+i,c*o-r*A,c*A+r*o,0,c*o+r*A,l*o+i,l*A-r*a,0,c*A-r*o,l*A+r*a,n*A*A+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,n,a){return this.set(1,i,n,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,n=t._x,a=t._y,o=t._z,A=t._w,c=n+n,l=a+a,h=o+o,u=n*c,g=n*l,f=n*h,V=a*l,d=a*h,p=o*h,m=A*c,E=A*l,I=A*h,w=i.x,M=i.y,B=i.z;return r[0]=(1-(V+p))*w,r[1]=(g+I)*w,r[2]=(f-E)*w,r[3]=0,r[4]=(g-I)*M,r[5]=(1-(u+p))*M,r[6]=(d+m)*M,r[7]=0,r[8]=(f+E)*B,r[9]=(d-m)*B,r[10]=(1-(u+V))*B,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,n=Bs.set(r[0],r[1],r[2]).length(),a=Bs.set(r[4],r[5],r[6]).length(),o=Bs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(n=-n),e.x=r[12],e.y=r[13],e.z=r[14],ti.copy(this);let A=1/n,c=1/a,l=1/o;return ti.elements[0]*=A,ti.elements[1]*=A,ti.elements[2]*=A,ti.elements[4]*=c,ti.elements[5]*=c,ti.elements[6]*=c,ti.elements[8]*=l,ti.elements[9]*=l,ti.elements[10]*=l,t.setFromRotationMatrix(ti),i.x=n,i.y=a,i.z=o,this}makePerspective(e,t,i,r,n,a,o=Mi){let A=this.elements,c=2*n/(t-e),l=2*n/(i-r),h=(t+e)/(t-e),u=(i+r)/(i-r),g,f;if(o===Mi)g=-(a+n)/(a-n),f=-2*a*n/(a-n);else if(o===Rn)g=-a/(a-n),f=-a*n/(a-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return A[0]=c,A[4]=0,A[8]=h,A[12]=0,A[1]=0,A[5]=l,A[9]=u,A[13]=0,A[2]=0,A[6]=0,A[10]=g,A[14]=f,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(e,t,i,r,n,a,o=Mi){let A=this.elements,c=1/(t-e),l=1/(i-r),h=1/(a-n),u=(t+e)*c,g=(i+r)*l,f,V;if(o===Mi)f=(a+n)*h,V=-2*h;else if(o===Rn)f=n*h,V=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return A[0]=2*c,A[4]=0,A[8]=0,A[12]=-u,A[1]=0,A[5]=2*l,A[9]=0,A[13]=-g,A[2]=0,A[6]=0,A[10]=V,A[14]=-f,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bs=new y,ti=new ze,yu=new y(0,0,0),Yu=new y(1,1,1),Fi=new y,Zr=new y,bt=new y,ol=new ze,Al=new Mt,cs=class s{constructor(e=0,t=0,i=0,r=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,n=r[0],a=r[4],o=r[8],A=r[1],c=r[5],l=r[9],h=r[2],u=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,g),this._z=Math.atan2(-a,n)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(A,c)):(this._y=Math.atan2(-h,n),this._z=0);break;case"ZXY":this._x=Math.asin(mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(A,n));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(A,n)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,n)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-l,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ol.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ol,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Al.setFromEuler(this),this.setFromQuaternion(Al,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Uu=0,ll=new y,Ms=new Mt,Ii=new ze,Xr=new y,rr=new y,Qu=new y,Gu=new Mt,cl=new y(1,0,0),hl=new y(0,1,0),ul=new y(0,0,1),Fu={type:"added"},Ku={type:"removed"},zt=class s extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new y,t=new cs,i=new Mt,r=new y(1,1,1);function n(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ze},normalMatrix:{value:new ke}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(cl,e)}rotateY(e){return this.rotateOnAxis(hl,e)}rotateZ(e){return this.rotateOnAxis(ul,e)}translateOnAxis(e,t){return ll.copy(e).applyQuaternion(this.quaternion),this.position.add(ll.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cl,e)}translateY(e){return this.translateOnAxis(hl,e)}translateZ(e){return this.translateOnAxis(ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xr.copy(e):Xr.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(rr,Xr,this.up):Ii.lookAt(Xr,rr,this.up),this.quaternion.setFromRotationMatrix(Ii),r&&(Ii.extractRotation(r.matrixWorld),Ms.setFromRotationMatrix(Ii),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Fu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ku)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let n=this.children[i].getObjectByProperty(e,t);if(n!==void 0)return n}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let n=0,a=r.length;n<a;n++)r[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,Qu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Gu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let n=t[i];(n.matrixWorldAutoUpdate===!0||e===!0)&&n.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let n=0,a=r.length;n<a;n++){let o=r[n];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function n(o,A){return o[A.uuid]===void 0&&(o[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=n(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let A=o.shapes;if(Array.isArray(A))for(let c=0,l=A.length;c<l;c++){let h=A[c];n(e.shapes,h)}else n(e.shapes,A)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let A=0,c=this.material.length;A<c;A++)o.push(n(e.materials,this.material[A]));r.material=o}else r.material=n(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let A=this.animations[o];r.animations.push(n(e.animations,A))}}if(t){let o=a(e.geometries),A=a(e.materials),c=a(e.textures),l=a(e.images),h=a(e.shapes),u=a(e.skeletons),g=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),A.length>0&&(i.materials=A),c.length>0&&(i.textures=c),l.length>0&&(i.images=l),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),g.length>0&&(i.animations=g),f.length>0&&(i.nodes=f)}return i.object=r,i;function a(o){let A=[];for(let c in o){let l=o[c];delete l.metadata,A.push(l)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};zt.DEFAULT_UP=new y(0,1,0),zt.DEFAULT_MATRIX_AUTO_UPDATE=!0,zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new y,Ci=new y,Ya=new y,vi=new y,Ss=new y,Rs=new y,gl=new y,Ua=new y,Qa=new y,Ga=new y,_r=!1,rs=class s{constructor(e=new y,t=new y,i=new y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ii.subVectors(e,t),r.cross(ii);let n=r.lengthSq();return n>0?r.multiplyScalar(1/Math.sqrt(n)):r.set(0,0,0)}static getBarycoord(e,t,i,r,n){ii.subVectors(r,t),Ci.subVectors(i,t),Ya.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Ci),A=ii.dot(Ya),c=Ci.dot(Ci),l=Ci.dot(Ya),h=a*c-o*o;if(h===0)return n.set(0,0,0),null;let u=1/h,g=(c*A-o*l)*u,f=(a*l-o*A)*u;return n.set(1-g-f,f,g)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getUV(e,t,i,r,n,a,o,A){return _r===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),_r=!0),this.getInterpolation(e,t,i,r,n,a,o,A)}static getInterpolation(e,t,i,r,n,a,o,A){return this.getBarycoord(e,t,i,r,vi)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(n,vi.x),A.addScaledVector(a,vi.y),A.addScaledVector(o,vi.z),A)}static isFrontFacing(e,t,i,r){return ii.subVectors(i,t),Ci.subVectors(e,t),ii.cross(Ci).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ii.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,n){return _r===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),_r=!0),s.getInterpolation(e,this.a,this.b,this.c,t,i,r,n)}getInterpolation(e,t,i,r,n){return s.getInterpolation(e,this.a,this.b,this.c,t,i,r,n)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,n=this.c,a,o;Ss.subVectors(r,i),Rs.subVectors(n,i),Ua.subVectors(e,i);let A=Ss.dot(Ua),c=Rs.dot(Ua);if(A<=0&&c<=0)return t.copy(i);Qa.subVectors(e,r);let l=Ss.dot(Qa),h=Rs.dot(Qa);if(l>=0&&h<=l)return t.copy(r);let u=A*h-l*c;if(u<=0&&A>=0&&l<=0)return a=A/(A-l),t.copy(i).addScaledVector(Ss,a);Ga.subVectors(e,n);let g=Ss.dot(Ga),f=Rs.dot(Ga);if(f>=0&&g<=f)return t.copy(n);let V=g*c-A*f;if(V<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Rs,o);let d=l*f-g*h;if(d<=0&&h-l>=0&&g-f>=0)return gl.subVectors(n,r),o=(h-l)/(h-l+(g-f)),t.copy(r).addScaledVector(gl,o);let p=1/(d+V+u);return a=V*p,o=u*p,t.copy(i).addScaledVector(Ss,a).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},$r={h:0,s:0,l:0};function Fa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=st){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_e.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=_e.workingColorSpace){return this.r=e,this.g=t,this.b=i,_e.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=_e.workingColorSpace){if(e=Xo(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=Fa(a,n,e+1/3),this.g=Fa(a,n,e),this.b=Fa(a,n,e-1/3)}return _e.toWorkingColorSpace(this,r),this}setStyle(e,t=st){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=st){let i=uc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=st){return _e.fromWorkingColorSpace(Ut.copy(this),e),Math.round(mt(Ut.r*255,0,255))*65536+Math.round(mt(Ut.g*255,0,255))*256+Math.round(mt(Ut.b*255,0,255))}getHexString(e=st){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_e.workingColorSpace){_e.fromWorkingColorSpace(Ut.copy(this),t);let i=Ut.r,r=Ut.g,n=Ut.b,a=Math.max(i,r,n),o=Math.min(i,r,n),A,c,l=(o+a)/2;if(o===a)A=0,c=0;else{let h=a-o;switch(c=l<=.5?h/(a+o):h/(2-a-o),a){case i:A=(r-n)/h+(r<n?6:0);break;case r:A=(n-i)/h+2;break;case n:A=(i-r)/h+4;break}A/=6}return e.h=A,e.s=c,e.l=l,e}getRGB(e,t=_e.workingColorSpace){return _e.fromWorkingColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=st){_e.fromWorkingColorSpace(Ut.copy(this),e);let t=Ut.r,i=Ut.g,r=Ut.b;return e!==st?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL($r);let i=Ar(Ki.h,$r.h,t),r=Ar(Ki.s,$r.s,t),n=Ar(Ki.l,$r.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new ye;ye.NAMES=uc;var zu=0,hs=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=qs,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Ha,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Cn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$A,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(i.blending=this.blending),this.side!==pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Na&&(i.blendSrc=this.blendSrc),this.blendDst!==Ha&&(i.blendDst=this.blendDst),this.blendEquation!==es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$A&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){let a=[];for(let o in n){let A=n[o];delete A.metadata,a.push(A)}return a}if(t){let n=r(e.textures),a=r(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},De=class extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},QV=Du();function Du(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),i=new Uint32Array(512),r=new Uint32Array(512);for(let A=0;A<256;++A){let c=A-127;c<-27?(i[A]=0,i[A|256]=32768,r[A]=24,r[A|256]=24):c<-14?(i[A]=1024>>-c-14,i[A|256]=1024>>-c-14|32768,r[A]=-c-1,r[A|256]=-c-1):c<=15?(i[A]=c+15<<10,i[A|256]=c+15<<10|32768,r[A]=13,r[A|256]=13):c<128?(i[A]=31744,i[A|256]=64512,r[A]=24,r[A|256]=24):(i[A]=31744,i[A|256]=64512,r[A]=13,r[A|256]=13)}let n=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let A=1;A<1024;++A){let c=A<<13,l=0;for(;!(c&8388608);)c<<=1,l-=8388608;c&=-8388609,l+=947912704,n[A]=c|l}for(let A=1024;A<2048;++A)n[A]=939524096+(A-1024<<13);for(let A=1;A<31;++A)a[A]=A<<23;a[31]=1199570944,a[32]=2147483648;for(let A=33;A<63;++A)a[A]=2147483648+(A-32<<23);a[63]=3347054592;for(let A=1;A<64;++A)A!==32&&(o[A]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:n,exponentTable:a,offsetTable:o}}var ft=new y,en=new ee,Dt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=el,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXY(t,en.x,en.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=zs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),r=Ft(r,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==el&&(e.usage=this.usage),e}};var Qn=class extends Dt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Gn=class extends Dt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ue=class extends Dt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Pu=0,Ht=new ze,Ka=new zt,ws=new y,Wt=new kt,nr=new kt,Bt=new y,ct=class s extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hc(e)?Gn:Qn)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new ke().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ht.makeRotationFromQuaternion(e),this.applyMatrix4(Ht),this}rotateX(e){return Ht.makeRotationX(e),this.applyMatrix4(Ht),this}rotateY(e){return Ht.makeRotationY(e),this.applyMatrix4(Ht),this}rotateZ(e){return Ht.makeRotationZ(e),this.applyMatrix4(Ht),this}translate(e,t,i){return Ht.makeTranslation(e,t,i),this.applyMatrix4(Ht),this}scale(e,t,i){return Ht.makeScale(e,t,i),this.applyMatrix4(Ht),this}lookAt(e){return Ka.lookAt(e),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let n=e[i];t.push(n.x,n.y,n.z||0)}return this.setAttribute("position",new Ue(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let n=t[i];Wt.setFromBufferAttribute(n),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new y,1/0);return}if(e){let i=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let o=t[n];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(Wt.min,nr.min),Wt.expandByPoint(Bt),Bt.addVectors(Wt.max,nr.max),Wt.expandByPoint(Bt)):(Wt.expandByPoint(nr.min),Wt.expandByPoint(nr.max))}Wt.getCenter(i);let r=0;for(let n=0,a=e.count;n<a;n++)Bt.fromBufferAttribute(e,n),r=Math.max(r,i.distanceToSquared(Bt));if(t)for(let n=0,a=t.length;n<a;n++){let o=t[n],A=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)Bt.fromBufferAttribute(o,c),A&&(ws.fromBufferAttribute(e,c),Bt.add(ws)),r=Math.max(r,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,r=t.position.array,n=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*o),4));let A=this.getAttribute("tangent").array,c=[],l=[];for(let x=0;x<o;x++)c[x]=new y,l[x]=new y;let h=new y,u=new y,g=new y,f=new ee,V=new ee,d=new ee,p=new y,m=new y;function E(x,F,K){h.fromArray(r,x*3),u.fromArray(r,F*3),g.fromArray(r,K*3),f.fromArray(a,x*2),V.fromArray(a,F*2),d.fromArray(a,K*2),u.sub(h),g.sub(h),V.sub(f),d.sub(f);let N=1/(V.x*d.y-d.x*V.y);isFinite(N)&&(p.copy(u).multiplyScalar(d.y).addScaledVector(g,-V.y).multiplyScalar(N),m.copy(g).multiplyScalar(V.x).addScaledVector(u,-d.x).multiplyScalar(N),c[x].add(p),c[F].add(p),c[K].add(p),l[x].add(m),l[F].add(m),l[K].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:i.length}]);for(let x=0,F=I.length;x<F;++x){let K=I[x],N=K.start,G=K.count;for(let D=N,J=N+G;D<J;D+=3)E(i[D+0],i[D+1],i[D+2])}let w=new y,M=new y,B=new y,Y=new y;function C(x){B.fromArray(n,x*3),Y.copy(B);let F=c[x];w.copy(F),w.sub(B.multiplyScalar(B.dot(F))).normalize(),M.crossVectors(Y,F);let K=M.dot(l[x])<0?-1:1;A[x*4]=w.x,A[x*4+1]=w.y,A[x*4+2]=w.z,A[x*4+3]=K}for(let x=0,F=I.length;x<F;++x){let K=I[x],N=K.start,G=K.count;for(let D=N,J=N+G;D<J;D+=3)C(i[D+0]),C(i[D+1]),C(i[D+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,g=i.count;u<g;u++)i.setXYZ(u,0,0,0);let r=new y,n=new y,a=new y,o=new y,A=new y,c=new y,l=new y,h=new y;if(e)for(let u=0,g=e.count;u<g;u+=3){let f=e.getX(u+0),V=e.getX(u+1),d=e.getX(u+2);r.fromBufferAttribute(t,f),n.fromBufferAttribute(t,V),a.fromBufferAttribute(t,d),l.subVectors(a,n),h.subVectors(r,n),l.cross(h),o.fromBufferAttribute(i,f),A.fromBufferAttribute(i,V),c.fromBufferAttribute(i,d),o.add(l),A.add(l),c.add(l),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(V,A.x,A.y,A.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,g=t.count;u<g;u+=3)r.fromBufferAttribute(t,u+0),n.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),l.subVectors(a,n),h.subVectors(r,n),l.cross(h),i.setXYZ(u+0,l.x,l.y,l.z),i.setXYZ(u+1,l.x,l.y,l.z),i.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,A){let c=o.array,l=o.itemSize,h=o.normalized,u=new c.constructor(A.length*l),g=0,f=0;for(let V=0,d=A.length;V<d;V++){o.isInterleavedBufferAttribute?g=A[V]*o.data.stride+o.offset:g=A[V]*l;for(let p=0;p<l;p++)u[f++]=c[g++]}return new Dt(u,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,r=this.attributes;for(let o in r){let A=r[o],c=e(A,i);t.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let A=[],c=n[o];for(let l=0,h=c.length;l<h;l++){let u=c[l],g=e(u,i);A.push(g)}t.morphAttributes[o]=A}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,A=a.length;o<A;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let A=this.parameters;for(let c in A)A[c]!==void 0&&(e[c]=A[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let A in i){let c=i[A];e.data.attributes[A]=c.toJSON(e.data)}let r={},n=!1;for(let A in this.morphAttributes){let c=this.morphAttributes[A],l=[];for(let h=0,u=c.length;h<u;h++){let g=c[h];l.push(g.toJSON(e.data))}l.length>0&&(r[A]=l,n=!0)}n&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let l=r[c];this.setAttribute(c,l.clone(t))}let n=e.morphAttributes;for(let c in n){let l=[],h=n[c];for(let u=0,g=h.length;u<g;u++)l.push(h[u].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,l=a.length;c<l;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pl=new ze,Xi=new ls,tn=new ai,dl=new y,ys=new y,Ys=new y,Us=new y,za=new y,sn=new y,rn=new ee,nn=new ee,an=new ee,fl=new y,El=new y,Vl=new y,on=new y,An=new y,Je=class extends zt{constructor(e=new ct,t=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(n&&o){sn.set(0,0,0);for(let A=0,c=n.length;A<c;A++){let l=o[A],h=n[A];l!==0&&(za.fromBufferAttribute(h,e),a?sn.addScaledVector(za,l):sn.addScaledVector(za.sub(t),l))}t.add(sn)}return t}raycast(e,t){let i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tn.copy(i.boundingSphere),tn.applyMatrix4(n),Xi.copy(e.ray).recast(e.near),!(tn.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(tn,dl)===null||Xi.origin.distanceToSquared(dl)>(e.far-e.near)**2))&&(pl.copy(n).invert(),Xi.copy(e.ray).applyMatrix4(pl),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,i){let r,n=this.geometry,a=this.material,o=n.index,A=n.attributes.position,c=n.attributes.uv,l=n.attributes.uv1,h=n.attributes.normal,u=n.groups,g=n.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,V=u.length;f<V;f++){let d=u[f],p=a[d.materialIndex],m=Math.max(d.start,g.start),E=Math.min(o.count,Math.min(d.start+d.count,g.start+g.count));for(let I=m,w=E;I<w;I+=3){let M=o.getX(I),B=o.getX(I+1),Y=o.getX(I+2);r=ln(this,p,e,i,c,l,h,M,B,Y),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let f=Math.max(0,g.start),V=Math.min(o.count,g.start+g.count);for(let d=f,p=V;d<p;d+=3){let m=o.getX(d),E=o.getX(d+1),I=o.getX(d+2);r=ln(this,a,e,i,c,l,h,m,E,I),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(A!==void 0)if(Array.isArray(a))for(let f=0,V=u.length;f<V;f++){let d=u[f],p=a[d.materialIndex],m=Math.max(d.start,g.start),E=Math.min(A.count,Math.min(d.start+d.count,g.start+g.count));for(let I=m,w=E;I<w;I+=3){let M=I,B=I+1,Y=I+2;r=ln(this,p,e,i,c,l,h,M,B,Y),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let f=Math.max(0,g.start),V=Math.min(A.count,g.start+g.count);for(let d=f,p=V;d<p;d+=3){let m=d,E=d+1,I=d+2;r=ln(this,a,e,i,c,l,h,m,E,I),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}};function Ou(s,e,t,i,r,n,a,o){let A;if(e.side===qt?A=i.intersectTriangle(a,n,r,!0,o):A=i.intersectTriangle(r,n,a,e.side===pi,o),A===null)return null;An.copy(o),An.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(An);return c<t.near||c>t.far?null:{distance:c,point:An.clone(),object:s}}function ln(s,e,t,i,r,n,a,o,A,c){s.getVertexPosition(o,ys),s.getVertexPosition(A,Ys),s.getVertexPosition(c,Us);let l=Ou(s,e,t,i,ys,Ys,Us,on);if(l){r&&(rn.fromBufferAttribute(r,o),nn.fromBufferAttribute(r,A),an.fromBufferAttribute(r,c),l.uv=rs.getInterpolation(on,ys,Ys,Us,rn,nn,an,new ee)),n&&(rn.fromBufferAttribute(n,o),nn.fromBufferAttribute(n,A),an.fromBufferAttribute(n,c),l.uv1=rs.getInterpolation(on,ys,Ys,Us,rn,nn,an,new ee),l.uv2=l.uv1),a&&(fl.fromBufferAttribute(a,o),El.fromBufferAttribute(a,A),Vl.fromBufferAttribute(a,c),l.normal=rs.getInterpolation(on,ys,Ys,Us,fl,El,Vl,new y),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let h={a:o,b:A,c,normal:new y,materialIndex:0};rs.getNormal(ys,Ys,Us,h.normal),l.face=h}return l}var Xt=class s extends ct{constructor(e=1,t=1,i=1,r=1,n=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:n,depthSegments:a};let o=this;r=Math.floor(r),n=Math.floor(n),a=Math.floor(a);let A=[],c=[],l=[],h=[],u=0,g=0;f("z","y","x",-1,-1,i,t,e,a,n,0),f("z","y","x",1,-1,i,t,-e,a,n,1),f("x","z","y",1,1,e,i,t,r,a,2),f("x","z","y",1,-1,e,i,-t,r,a,3),f("x","y","z",1,-1,e,t,i,r,n,4),f("x","y","z",-1,-1,e,t,-i,r,n,5),this.setIndex(A),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(h,2));function f(V,d,p,m,E,I,w,M,B,Y,C){let x=I/B,F=w/Y,K=I/2,N=w/2,G=M/2,D=B+1,J=Y+1,j=0,P=0,b=new y;for(let L=0;L<J;L++){let H=L*F-N;for(let he=0;he<D;he++){let W=he*x-K;b[V]=W*m,b[d]=H*E,b[p]=G,c.push(b.x,b.y,b.z),b[V]=0,b[d]=0,b[p]=M>0?1:-1,l.push(b.x,b.y,b.z),h.push(he/B),h.push(1-L/Y),j+=1}}for(let L=0;L<Y;L++)for(let H=0;H<B;H++){let he=u+H+D*L,W=u+H+D*(L+1),$=u+(H+1)+D*(L+1),Ve=u+(H+1)+D*L;A.push(he,W,Ve),A.push(W,$,Ve),P+=6}o.addGroup(g,P,C),g+=P,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ls(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let r=s[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Kt(s){let e={};for(let t=0;t<s.length;t++){let i=Ls(s[t]);for(let r in i)e[r]=i[r]}return e}function qu(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function gc(s){return s.getRenderTarget()===null?s.outputColorSpace:_e.workingColorSpace}var Tu={clone:Ls,merge:Kt},bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bu,this.fragmentShader=Wu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=qu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let n=this.uniforms[r].value;n&&n.isTexture?t.uniforms[r]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[r]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[r]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[r]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[r]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[r]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[r]={type:"m4",value:n.toArray()}:t.uniforms[r]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Vr=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qt=class extends Vr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ts*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let A=a.fullWidth,c=a.fullHeight;n+=a.offsetX*r/A,t-=a.offsetY*i/c,r*=a.width/A,i*=a.height/c}let o=this.filmOffset;o!==0&&(n+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qs=-90,Gs=1,ro=class extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Qt(Qs,Gs,e,t);r.layers=this.layers,this.add(r);let n=new Qt(Qs,Gs,e,t);n.layers=this.layers,this.add(n);let a=new Qt(Qs,Gs,e,t);a.layers=this.layers,this.add(a);let o=new Qt(Qs,Gs,e,t);o.layers=this.layers,this.add(o);let A=new Qt(Qs,Gs,e,t);A.layers=this.layers,this.add(A);let c=new Qt(Qs,Gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,n,a,o,A]=t;for(let c of t)this.remove(c);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===Rn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,o,A,c,l]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let V=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,A),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=V,e.setRenderTarget(i,5,r),e.render(t,l),e.setRenderTarget(h,u,g),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Fn=class extends Tt{constructor(e,t,i,r,n,a,o,A,c,l){e=e!==void 0?e:[],t=t!==void 0?t:ks,super(e,t,i,r,n,a,o,A,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},no=class extends Ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(lr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===os?st:Zt),this.texture=new Fn(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:lt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Xt(5,5,5),n=new oi({name:"CubemapFromEquirect",uniforms:Ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:Pi});n.uniforms.tEquirect.value=t;let a=new Je(r,n),o=t.minFilter;return t.minFilter===As&&(t.minFilter=lt),new ro(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(n)}},Da=new y,ku=new y,ju=new ke,Bi=class{constructor(e=new y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Da.subVectors(i,t).cross(ku.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Da),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ju.getNormalMatrix(e),r=this.coplanarPoint(Da).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new ai,cn=new y,Ns=class{constructor(e=new Bi,t=new Bi,i=new Bi,r=new Bi,n=new Bi,a=new Bi){this.planes=[e,t,i,r,n,a]}set(e,t,i,r,n,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(n),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi){let i=this.planes,r=e.elements,n=r[0],a=r[1],o=r[2],A=r[3],c=r[4],l=r[5],h=r[6],u=r[7],g=r[8],f=r[9],V=r[10],d=r[11],p=r[12],m=r[13],E=r[14],I=r[15];if(i[0].setComponents(A-n,u-c,d-g,I-p).normalize(),i[1].setComponents(A+n,u+c,d+g,I+p).normalize(),i[2].setComponents(A+a,u+l,d+f,I+m).normalize(),i[3].setComponents(A-a,u-l,d-f,I-m).normalize(),i[4].setComponents(A-o,u-h,d-V,I-E).normalize(),t===Mi)i[5].setComponents(A+o,u+h,d+V,I+E).normalize();else if(t===Rn)i[5].setComponents(o,h,V,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(cn.x=r.normal.x>0?e.max.x:e.min.x,cn.y=r.normal.y>0?e.max.y:e.min.y,cn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pc(){let s=null,e=!1,t=null,i=null;function r(n,a){t(n,a),i=s.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(r),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){s=n}}}function Ju(s,e){let t=e.isWebGL2,i=new WeakMap;function r(c,l){let h=c.array,u=c.usage,g=h.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,h,u),c.onUploadCallback();let V;if(h instanceof Float32Array)V=s.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)V=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else V=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)V=s.SHORT;else if(h instanceof Uint32Array)V=s.UNSIGNED_INT;else if(h instanceof Int32Array)V=s.INT;else if(h instanceof Int8Array)V=s.BYTE;else if(h instanceof Uint8Array)V=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)V=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:V,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:g}}function n(c,l,h){let u=l.array,g=l._updateRange,f=l.updateRanges;if(s.bindBuffer(h,c),g.count===-1&&f.length===0&&s.bufferSubData(h,0,u),f.length!==0){for(let V=0,d=f.length;V<d;V++){let p=f[V];t?s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}l.clearUpdateRanges()}g.count!==-1&&(t?s.bufferSubData(h,g.offset*u.BYTES_PER_ELEMENT,u,g.offset,g.count):s.bufferSubData(h,g.offset*u.BYTES_PER_ELEMENT,u.subarray(g.offset,g.offset+g.count)),g.count=-1),l.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=i.get(c);l&&(s.deleteBuffer(l.buffer),i.delete(c))}function A(c,l){if(c.isGLBufferAttribute){let u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);if(h===void 0)i.set(c,r(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:a,remove:o,update:A}}var ht=class s extends ct{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let n=e/2,a=t/2,o=Math.floor(i),A=Math.floor(r),c=o+1,l=A+1,h=e/o,u=t/A,g=[],f=[],V=[],d=[];for(let p=0;p<l;p++){let m=p*u-a;for(let E=0;E<c;E++){let I=E*h-n;f.push(I,-m,0),V.push(0,0,1),d.push(E/o),d.push(1-p/A)}}for(let p=0;p<A;p++)for(let m=0;m<o;m++){let E=m+c*p,I=m+c*(p+1),w=m+1+c*(p+1),M=m+1+c*p;g.push(E,I,M),g.push(I,w,M)}this.setIndex(g),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(V,3)),this.setAttribute("uv",new Ue(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Lu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xu=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,_u=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$u=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ng=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ag=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,og=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,fg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Eg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Vg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Kg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,$g=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ap=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Up=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Op=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$p=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,ed=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,td=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rd=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nd=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ad=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,od=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ad=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ld=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cd=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hd=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ud=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,pd=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fd=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ed=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vd=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,md=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Id=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Bd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Md=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Oe={alphahash_fragment:Lu,alphahash_pars_fragment:Nu,alphamap_fragment:Hu,alphamap_pars_fragment:Zu,alphatest_fragment:Xu,alphatest_pars_fragment:_u,aomap_fragment:$u,aomap_pars_fragment:eg,batching_pars_vertex:tg,batching_vertex:ig,begin_vertex:sg,beginnormal_vertex:rg,bsdfs:ng,iridescence_fragment:ag,bumpmap_pars_fragment:og,clipping_planes_fragment:Ag,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:cg,clipping_planes_vertex:hg,color_fragment:ug,color_pars_fragment:gg,color_pars_vertex:pg,color_vertex:dg,common:fg,cube_uv_reflection_fragment:Eg,defaultnormal_vertex:Vg,displacementmap_pars_vertex:mg,displacementmap_vertex:Ig,emissivemap_fragment:Cg,emissivemap_pars_fragment:vg,colorspace_fragment:xg,colorspace_pars_fragment:Bg,envmap_fragment:Mg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:Rg,envmap_pars_vertex:wg,envmap_physical_pars_fragment:qg,envmap_vertex:yg,fog_vertex:Yg,fog_pars_vertex:Ug,fog_fragment:Qg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Fg,lightmap_fragment:Kg,lightmap_pars_fragment:zg,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Pg,lights_pars_begin:Og,lights_toon_fragment:Tg,lights_toon_pars_fragment:bg,lights_phong_fragment:Wg,lights_phong_pars_fragment:kg,lights_physical_fragment:jg,lights_physical_pars_fragment:Jg,lights_fragment_begin:Lg,lights_fragment_maps:Ng,lights_fragment_end:Hg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:$g,map_fragment:ep,map_pars_fragment:tp,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:np,morphcolor_vertex:ap,morphnormal_vertex:op,morphtarget_pars_vertex:Ap,morphtarget_vertex:lp,normal_fragment_begin:cp,normal_fragment_maps:hp,normal_pars_fragment:up,normal_pars_vertex:gp,normal_vertex:pp,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:Ep,clearcoat_pars_fragment:Vp,iridescence_pars_fragment:mp,opaque_fragment:Ip,packing:Cp,premultiplied_alpha_fragment:vp,project_vertex:xp,dithering_fragment:Bp,dithering_pars_fragment:Mp,roughnessmap_fragment:Sp,roughnessmap_pars_fragment:Rp,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:yp,shadowmap_vertex:Yp,shadowmask_pars_fragment:Up,skinbase_vertex:Qp,skinning_pars_vertex:Gp,skinning_vertex:Fp,skinnormal_vertex:Kp,specularmap_fragment:zp,specularmap_pars_fragment:Dp,tonemapping_fragment:Pp,tonemapping_pars_fragment:Op,transmission_fragment:qp,transmission_pars_fragment:Tp,uv_pars_fragment:bp,uv_pars_vertex:Wp,uv_vertex:kp,worldpos_vertex:jp,background_vert:Jp,background_frag:Lp,backgroundCube_vert:Np,backgroundCube_frag:Hp,cube_vert:Zp,cube_frag:Xp,depth_vert:_p,depth_frag:$p,distanceRGBA_vert:ed,distanceRGBA_frag:td,equirect_vert:id,equirect_frag:sd,linedashed_vert:rd,linedashed_frag:nd,meshbasic_vert:ad,meshbasic_frag:od,meshlambert_vert:Ad,meshlambert_frag:ld,meshmatcap_vert:cd,meshmatcap_frag:hd,meshnormal_vert:ud,meshnormal_frag:gd,meshphong_vert:pd,meshphong_frag:dd,meshphysical_vert:fd,meshphysical_frag:Ed,meshtoon_vert:Vd,meshtoon_frag:md,points_vert:Id,points_frag:Cd,shadow_vert:vd,shadow_frag:xd,sprite_vert:Bd,sprite_frag:Md},le={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},gi={basic:{uniforms:Kt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Kt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ye(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Kt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Kt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Kt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new ye(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Kt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Kt([le.points,le.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Kt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Kt([le.common,le.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Kt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Kt([le.sprite,le.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Kt([le.common,le.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Kt([le.lights,le.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};gi.physical={uniforms:Kt([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var hn={r:0,b:0,g:0};function Sd(s,e,t,i,r,n,a){let o=new ye(0),A=n===!0?0:1,c,l,h=null,u=0,g=null;function f(d,p){let m=!1,E=p.isScene===!0?p.background:null;E&&E.isTexture&&(E=(p.backgroundBlurriness>0?t:e).get(E)),E===null?V(o,A):E&&E.isColor&&(V(E,1),m=!0);let I=s.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||m)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),E&&(E.isCubeTexture||E.mapping===Hn)?(l===void 0&&(l=new Je(new Xt(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Ls(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,M,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=_e.getTransfer(E.colorSpace)!==rt,(h!==E||u!==E.version||g!==s.toneMapping)&&(l.material.needsUpdate=!0,h=E,u=E.version,g=s.toneMapping),l.layers.enableAll(),d.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Je(new ht(2,2),new oi({name:"BackgroundMaterial",uniforms:Ls(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=_e.getTransfer(E.colorSpace)!==rt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||g!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,g=s.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function V(d,p){d.getRGB(hn,gc(s)),i.buffers.color.setClear(hn.r,hn.g,hn.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(d,p=1){o.set(d),A=p,V(o,A)},getClearAlpha:function(){return A},setClearAlpha:function(d){A=d,V(o,A)},render:f}}function Rd(s,e,t,i){let r=s.getParameter(s.MAX_VERTEX_ATTRIBS),n=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||n!==null,o={},A=d(null),c=A,l=!1;function h(G,D,J,j,P){let b=!1;if(a){let L=V(j,J,D);c!==L&&(c=L,g(c.object)),b=p(G,j,J,P),b&&m(G,j,J,P)}else{let L=D.wireframe===!0;(c.geometry!==j.id||c.program!==J.id||c.wireframe!==L)&&(c.geometry=j.id,c.program=J.id,c.wireframe=L,b=!0)}P!==null&&t.update(P,s.ELEMENT_ARRAY_BUFFER),(b||l)&&(l=!1,Y(G,D,J,j),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function u(){return i.isWebGL2?s.createVertexArray():n.createVertexArrayOES()}function g(G){return i.isWebGL2?s.bindVertexArray(G):n.bindVertexArrayOES(G)}function f(G){return i.isWebGL2?s.deleteVertexArray(G):n.deleteVertexArrayOES(G)}function V(G,D,J){let j=J.wireframe===!0,P=o[G.id];P===void 0&&(P={},o[G.id]=P);let b=P[D.id];b===void 0&&(b={},P[D.id]=b);let L=b[j];return L===void 0&&(L=d(u()),b[j]=L),L}function d(G){let D=[],J=[],j=[];for(let P=0;P<r;P++)D[P]=0,J[P]=0,j[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:J,attributeDivisors:j,object:G,attributes:{},index:null}}function p(G,D,J,j){let P=c.attributes,b=D.attributes,L=0,H=J.getAttributes();for(let he in H)if(H[he].location>=0){let W=P[he],$=b[he];if($===void 0&&(he==="instanceMatrix"&&G.instanceMatrix&&($=G.instanceMatrix),he==="instanceColor"&&G.instanceColor&&($=G.instanceColor)),W===void 0||W.attribute!==$||$&&W.data!==$.data)return!0;L++}return c.attributesNum!==L||c.index!==j}function m(G,D,J,j){let P={},b=D.attributes,L=0,H=J.getAttributes();for(let he in H)if(H[he].location>=0){let W=b[he];W===void 0&&(he==="instanceMatrix"&&G.instanceMatrix&&(W=G.instanceMatrix),he==="instanceColor"&&G.instanceColor&&(W=G.instanceColor));let $={};$.attribute=W,W&&W.data&&($.data=W.data),P[he]=$,L++}c.attributes=P,c.attributesNum=L,c.index=j}function E(){let G=c.newAttributes;for(let D=0,J=G.length;D<J;D++)G[D]=0}function I(G){w(G,0)}function w(G,D){let J=c.newAttributes,j=c.enabledAttributes,P=c.attributeDivisors;J[G]=1,j[G]===0&&(s.enableVertexAttribArray(G),j[G]=1),P[G]!==D&&((i.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](G,D),P[G]=D)}function M(){let G=c.newAttributes,D=c.enabledAttributes;for(let J=0,j=D.length;J<j;J++)D[J]!==G[J]&&(s.disableVertexAttribArray(J),D[J]=0)}function B(G,D,J,j,P,b,L){L===!0?s.vertexAttribIPointer(G,D,J,P,b):s.vertexAttribPointer(G,D,J,j,P,b)}function Y(G,D,J,j){if(i.isWebGL2===!1&&(G.isInstancedMesh||j.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;E();let P=j.attributes,b=J.getAttributes(),L=D.defaultAttributeValues;for(let H in b){let he=b[H];if(he.location>=0){let W=P[H];if(W===void 0&&(H==="instanceMatrix"&&G.instanceMatrix&&(W=G.instanceMatrix),H==="instanceColor"&&G.instanceColor&&(W=G.instanceColor)),W!==void 0){let $=W.normalized,Ve=W.itemSize,pe=t.get(W);if(pe===void 0)continue;let me=pe.buffer,Qe=pe.type,Me=pe.bytesPerElement,Ce=i.isWebGL2===!0&&(Qe===s.INT||Qe===s.UNSIGNED_INT||W.gpuType===ec);if(W.isInterleavedBufferAttribute){let Z=W.data,U=Z.stride,ae=W.offset;if(Z.isInstancedInterleavedBuffer){for(let te=0;te<he.locationSize;te++)w(he.location+te,Z.meshPerAttribute);G.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let te=0;te<he.locationSize;te++)I(he.location+te);s.bindBuffer(s.ARRAY_BUFFER,me);for(let te=0;te<he.locationSize;te++)B(he.location+te,Ve/he.locationSize,Qe,$,U*Me,(ae+Ve/he.locationSize*te)*Me,Ce)}else{if(W.isInstancedBufferAttribute){for(let Z=0;Z<he.locationSize;Z++)w(he.location+Z,W.meshPerAttribute);G.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Z=0;Z<he.locationSize;Z++)I(he.location+Z);s.bindBuffer(s.ARRAY_BUFFER,me);for(let Z=0;Z<he.locationSize;Z++)B(he.location+Z,Ve/he.locationSize,Qe,$,Ve*Me,Ve/he.locationSize*Z*Me,Ce)}}else if(L!==void 0){let $=L[H];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(he.location,$);break;case 3:s.vertexAttrib3fv(he.location,$);break;case 4:s.vertexAttrib4fv(he.location,$);break;default:s.vertexAttrib1fv(he.location,$)}}}}M()}function C(){K();for(let G in o){let D=o[G];for(let J in D){let j=D[J];for(let P in j)f(j[P].object),delete j[P];delete D[J]}delete o[G]}}function x(G){if(o[G.id]===void 0)return;let D=o[G.id];for(let J in D){let j=D[J];for(let P in j)f(j[P].object),delete j[P];delete D[J]}delete o[G.id]}function F(G){for(let D in o){let J=o[D];if(J[G.id]===void 0)continue;let j=J[G.id];for(let P in j)f(j[P].object),delete j[P];delete J[G.id]}}function K(){N(),l=!0,c!==A&&(c=A,g(c.object))}function N(){A.geometry=null,A.program=null,A.wireframe=!1}return{setup:h,reset:K,resetDefaultState:N,dispose:C,releaseStatesOfGeometry:x,releaseStatesOfProgram:F,initAttributes:E,enableAttribute:I,disableUnusedAttributes:M}}function wd(s,e,t,i){let r=i.isWebGL2,n;function a(l){n=l}function o(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function A(l,h,u){if(u===0)return;let g,f;if(r)g=s,f="drawArraysInstanced";else if(g=e.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[f](n,l,h,u),t.update(h,n,u)}function c(l,h,u){if(u===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<u;f++)this.render(l[f],h[f]);else{g.multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let V=0;V<u;V++)f+=h[V];t.update(f,n,1)}}this.setMode=a,this.render=o,this.renderInstances=A,this.renderMultiDraw=c}function yd(s,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let B=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function n(B){if(B==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",A=n(o);A!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",A,"instead."),o=A);let c=a||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),V=s.getParameter(s.MAX_VERTEX_ATTRIBS),d=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),m=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=u>0,I=a||e.has("OES_texture_float"),w=E&&I,M=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:n,precision:o,logarithmicDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:g,maxCubemapSize:f,maxAttributes:V,maxVertexUniforms:d,maxVaryings:p,maxFragmentUniforms:m,vertexTextures:E,floatFragmentTextures:I,floatVertexTextures:w,maxSamples:M}}function Yd(s){let e=this,t=null,i=0,r=!1,n=!1,a=new Bi,o=new ke,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let g=h.length!==0||u||i!==0||r;return r=u,i=h.length,g},this.beginShadows=function(){n=!0,l(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,g){let f=h.clippingPlanes,V=h.clipIntersection,d=h.clipShadows,p=s.get(h);if(!r||f===null||f.length===0||n&&!d)n?l(null):c();else{let m=n?0:i,E=m*4,I=p.clippingState||null;A.value=I,I=l(f,u,E,g);for(let w=0;w!==E;++w)I[w]=t[w];p.clippingState=I,this.numIntersection=V?this.numPlanes:0,this.numPlanes+=m}};function c(){A.value!==t&&(A.value=t,A.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(h,u,g,f){let V=h!==null?h.length:0,d=null;if(V!==0){if(d=A.value,f!==!0||d===null){let p=g+V*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(d===null||d.length<p)&&(d=new Float32Array(p));for(let E=0,I=g;E!==V;++E,I+=4)a.copy(h[E]).applyMatrix4(m,o),a.normal.toArray(d,I),d[I+3]=a.constant}A.value=d,A.needsUpdate=!0}return e.numPlanes=V,e.numIntersection=0,d}}function Ud(s){let e=new WeakMap;function t(a,o){return o===Za?a.mapping=ks:o===Xa&&(a.mapping=js),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Za||o===Xa)if(e.has(a)){let A=e.get(a).texture;return t(A,a.mapping)}else{let A=a.image;if(A&&A.height>0){let c=new no(A.height/2);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let A=e.get(o);A!==void 0&&(e.delete(o),A.dispose())}function n(){e=new WeakMap}return{get:i,dispose:n}}var Hs=class extends Vr{constructor(e=-1,t=1,i=1,r=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,n=i-e,a=i+e,o=r+t,A=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=c*this.view.offsetX,a=n+c*this.view.width,o-=l*this.view.offsetY,A=o-l*this.view.height}this.projectionMatrix.makeOrthographic(n,a,o,A,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ds=4,ml=[.125,.215,.35,.446,.526,.582],ts=20,Pa=new Hs,Il=new ye,Oa=null,qa=0,Ta=0,$i=(1+Math.sqrt(5))/2,Fs=1/$i,Cl=[new y(1,1,1),new y(-1,1,1),new y(1,1,-1),new y(-1,1,-1),new y(0,$i,Fs),new y(0,$i,-Fs),new y(Fs,0,$i),new y(-Fs,0,$i),new y($i,Fs,0),new y(-$i,Fs,0)],Kn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Oa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),this._setSize(256);let n=this._allocateTargets();return n.depthBuffer=!0,this._sceneToCubeUV(e,i,r,n),t>0&&this._blur(n,0,0,t),this._applyPMREM(n),this._cleanup(n),n}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Oa,qa,Ta),e.scissorTest=!1,un(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:lt,minFilter:lt,generateMipmaps:!1,type:pr,format:ri,colorSpace:Si,depthBuffer:!1},r=vl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vl(e,t,i);let{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qd(n)),this._blurMaterial=Gd(n,e,t)}return r}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,Pa)}_sceneToCubeUV(e,t,i,r){let n=new Qt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],A=this._renderer,c=A.autoClear,l=A.toneMapping;A.getClearColor(Il),A.toneMapping=Oi,A.autoClear=!1;let h=new De({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),u=new Je(new Xt,h),g=!1,f=e.background;f?f.isColor&&(h.color.copy(f),e.background=null,g=!0):(h.color.copy(Il),g=!0);for(let V=0;V<6;V++){let d=V%3;d===0?(n.up.set(0,a[V],0),n.lookAt(o[V],0,0)):d===1?(n.up.set(0,0,a[V]),n.lookAt(0,o[V],0)):(n.up.set(0,a[V],0),n.lookAt(0,0,o[V]));let p=this._cubeSize;un(r,d*p,V>2?p:0,p,p),A.setRenderTarget(r),g&&A.render(u,n),A.render(e,n)}u.geometry.dispose(),u.material.dispose(),A.toneMapping=l,A.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ks||e.mapping===js;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xl());let n=r?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],n),o=n.uniforms;o.envMap.value=e;let A=this._cubeSize;un(t,0,0,3*A,2*A),i.setRenderTarget(t),i.render(a,Pa)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let n=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cl[(r-1)%Cl.length];this._blur(e,r-1,r,n,a)}t.autoClear=i}_blur(e,t,i,r,n){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",n),this._halfBlur(a,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,a,o){let A=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,h=new Je(this._lodPlanes[r],c),u=c.uniforms,g=this._sizeLods[i]-1,f=isFinite(n)?Math.PI/(2*g):2*Math.PI/(2*ts-1),V=n/f,d=isFinite(n)?1+Math.floor(l*V):ts;d>ts&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ts}`);let p=[],m=0;for(let B=0;B<ts;++B){let Y=B/V,C=Math.exp(-Y*Y/2);p.push(C),B===0?m+=C:B<d&&(m+=2*C)}for(let B=0;B<p.length;B++)p[B]=p[B]/m;u.envMap.value=e.texture,u.samples.value=d,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:E}=this;u.dTheta.value=f,u.mipInt.value=E-i;let I=this._sizeLods[r],w=3*I*(r>E-Ds?r-E+Ds:0),M=4*(this._cubeSize-I);un(t,w,M,3*I,2*I),A.setRenderTarget(t),A.render(h,Pa)}};function Qd(s){let e=[],t=[],i=[],r=s,n=s-Ds+1+ml.length;for(let a=0;a<n;a++){let o=Math.pow(2,r);t.push(o);let A=1/o;a>s-Ds?A=ml[a-s+Ds-1]:a===0&&(A=0),i.push(A);let c=1/(o-2),l=-c,h=1+c,u=[l,l,h,l,h,h,l,l,h,h,l,h],g=6,f=6,V=3,d=2,p=1,m=new Float32Array(V*f*g),E=new Float32Array(d*f*g),I=new Float32Array(p*f*g);for(let M=0;M<g;M++){let B=M%3*2/3-1,Y=M>2?0:-1,C=[B,Y,0,B+2/3,Y,0,B+2/3,Y+1,0,B,Y,0,B+2/3,Y+1,0,B,Y+1,0];m.set(C,V*f*M),E.set(u,d*f*M);let x=[M,M,M,M,M,M];I.set(x,p*f*M)}let w=new ct;w.setAttribute("position",new Dt(m,V)),w.setAttribute("uv",new Dt(E,d)),w.setAttribute("faceIndex",new Dt(I,p)),e.push(w),r>Ds&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function vl(s,e,t){let i=new Ri(s,e,t);return i.texture.mapping=Hn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function un(s,e,t,i,r){s.viewport.set(e,t,i,r),s.scissor.set(e,t,i,r)}function Gd(s,e,t){let i=new Float32Array(ts),r=new y(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:_o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function xl(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Bl(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function _o(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Fd(s){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let A=o.mapping,c=A===Za||A===Xa,l=A===ks||A===js;if(c||l)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new Kn(s)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{let h=o.image;if(c&&h&&h.height>0||l&&h&&r(h)){t===null&&(t=new Kn(s));let u=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,u),o.addEventListener("dispose",n),u.texture}else return null}}}return o}function r(o){let A=0,c=6;for(let l=0;l<c;l++)o[l]!==void 0&&A++;return A===c}function n(o){let A=o.target;A.removeEventListener("dispose",n);let c=e.get(A);c!==void 0&&(e.delete(A),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Kd(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function zd(s,e,t,i){let r={},n=new WeakMap;function a(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let f in u.attributes)e.remove(u.attributes[f]);for(let f in u.morphAttributes){let V=u.morphAttributes[f];for(let d=0,p=V.length;d<p;d++)e.remove(V[d])}u.removeEventListener("dispose",a),delete r[u.id];let g=n.get(u);g&&(e.remove(g),n.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function A(h){let u=h.attributes;for(let f in u)e.update(u[f],s.ARRAY_BUFFER);let g=h.morphAttributes;for(let f in g){let V=g[f];for(let d=0,p=V.length;d<p;d++)e.update(V[d],s.ARRAY_BUFFER)}}function c(h){let u=[],g=h.index,f=h.attributes.position,V=0;if(g!==null){let m=g.array;V=g.version;for(let E=0,I=m.length;E<I;E+=3){let w=m[E+0],M=m[E+1],B=m[E+2];u.push(w,M,M,B,B,w)}}else if(f!==void 0){let m=f.array;V=f.version;for(let E=0,I=m.length/3-1;E<I;E+=3){let w=E+0,M=E+1,B=E+2;u.push(w,M,M,B,B,w)}}else return;let d=new(hc(u)?Gn:Qn)(u,1);d.version=V;let p=n.get(h);p&&e.remove(p),n.set(h,d)}function l(h){let u=n.get(h);if(u){let g=h.index;g!==null&&u.version<g.version&&c(h)}else c(h);return n.get(h)}return{get:o,update:A,getWireframeAttribute:l}}function Dd(s,e,t,i){let r=i.isWebGL2,n;function a(g){n=g}let o,A;function c(g){o=g.type,A=g.bytesPerElement}function l(g,f){s.drawElements(n,f,o,g*A),t.update(f,n,1)}function h(g,f,V){if(V===0)return;let d,p;if(r)d=s,p="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[p](n,f,o,g*A,V),t.update(f,n,V)}function u(g,f,V){if(V===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<V;p++)this.render(g[p]/A,f[p]);else{d.multiDrawElementsWEBGL(n,f,0,o,g,0,V);let p=0;for(let m=0;m<V;m++)p+=f[m];t.update(p,n,1)}}this.setMode=a,this.setIndex=c,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function Pd(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(n/3);break;case s.LINES:t.lines+=o*(n/2);break;case s.LINE_STRIP:t.lines+=o*(n-1);break;case s.LINE_LOOP:t.lines+=o*n;break;case s.POINTS:t.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Od(s,e){return s[0]-e[0]}function qd(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Td(s,e,t){let i={},r=new Float32Array(8),n=new WeakMap,a=new Et,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function A(c,l,h){let u=c.morphTargetInfluences;if(e.isWebGL2===!0){let g=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=g!==void 0?g.length:0,V=n.get(l);if(V===void 0||V.count!==f){let m=function(){N.dispose(),n.delete(l),l.removeEventListener("dispose",m)};V!==void 0&&V.texture.dispose();let E=l.morphAttributes.position!==void 0,I=l.morphAttributes.normal!==void 0,w=l.morphAttributes.color!==void 0,M=l.morphAttributes.position||[],B=l.morphAttributes.normal||[],Y=l.morphAttributes.color||[],C=0;E===!0&&(C=1),I===!0&&(C=2),w===!0&&(C=3);let x=l.attributes.position.count*C,F=1;x>e.maxTextureSize&&(F=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let K=new Float32Array(x*F*4*f),N=new Un(K,x,F,f);N.type=Di,N.needsUpdate=!0;let G=C*4;for(let D=0;D<f;D++){let J=M[D],j=B[D],P=Y[D],b=x*F*4*D;for(let L=0;L<J.count;L++){let H=L*G;E===!0&&(a.fromBufferAttribute(J,L),K[b+H+0]=a.x,K[b+H+1]=a.y,K[b+H+2]=a.z,K[b+H+3]=0),I===!0&&(a.fromBufferAttribute(j,L),K[b+H+4]=a.x,K[b+H+5]=a.y,K[b+H+6]=a.z,K[b+H+7]=0),w===!0&&(a.fromBufferAttribute(P,L),K[b+H+8]=a.x,K[b+H+9]=a.y,K[b+H+10]=a.z,K[b+H+11]=P.itemSize===4?a.w:1)}}V={count:f,texture:N,size:new ee(x,F)},n.set(l,V),l.addEventListener("dispose",m)}let d=0;for(let m=0;m<u.length;m++)d+=u[m];let p=l.morphTargetsRelative?1:1-d;h.getUniforms().setValue(s,"morphTargetBaseInfluence",p),h.getUniforms().setValue(s,"morphTargetInfluences",u),h.getUniforms().setValue(s,"morphTargetsTexture",V.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",V.size)}else{let g=u===void 0?0:u.length,f=i[l.id];if(f===void 0||f.length!==g){f=[];for(let E=0;E<g;E++)f[E]=[E,0];i[l.id]=f}for(let E=0;E<g;E++){let I=f[E];I[0]=E,I[1]=u[E]}f.sort(qd);for(let E=0;E<8;E++)E<g&&f[E][1]?(o[E][0]=f[E][0],o[E][1]=f[E][1]):(o[E][0]=Number.MAX_SAFE_INTEGER,o[E][1]=0);o.sort(Od);let V=l.morphAttributes.position,d=l.morphAttributes.normal,p=0;for(let E=0;E<8;E++){let I=o[E],w=I[0],M=I[1];w!==Number.MAX_SAFE_INTEGER&&M?(V&&l.getAttribute("morphTarget"+E)!==V[w]&&l.setAttribute("morphTarget"+E,V[w]),d&&l.getAttribute("morphNormal"+E)!==d[w]&&l.setAttribute("morphNormal"+E,d[w]),r[E]=M,p+=M):(V&&l.hasAttribute("morphTarget"+E)===!0&&l.deleteAttribute("morphTarget"+E),d&&l.hasAttribute("morphNormal"+E)===!0&&l.deleteAttribute("morphNormal"+E),r[E]=0)}let m=l.morphTargetsRelative?1:1-p;h.getUniforms().setValue(s,"morphTargetBaseInfluence",m),h.getUniforms().setValue(s,"morphTargetInfluences",r)}}return{update:A}}function bd(s,e,t,i){let r=new WeakMap;function n(A){let c=i.render.frame,l=A.geometry,h=e.get(A,l);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),A.isInstancedMesh&&(A.hasEventListener("dispose",o)===!1&&A.addEventListener("dispose",o),r.get(A)!==c&&(t.update(A.instanceMatrix,s.ARRAY_BUFFER),A.instanceColor!==null&&t.update(A.instanceColor,s.ARRAY_BUFFER),r.set(A,c))),A.isSkinnedMesh){let u=A.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return h}function a(){r=new WeakMap}function o(A){let c=A.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:n,dispose:a}}var zn=class extends Tt{constructor(e,t,i,r,n,a,o,A,c,l){if(l=l!==void 0?l:as,l!==as&&l!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===as&&(i=zi),i===void 0&&l===Js&&(i=ns),super(null,r,n,a,o,A,l,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Rt,this.minFilter=A!==void 0?A:Rt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},dc=new Tt,fc=new zn(1,1);fc.compareFunction=lc;var Ec=new Un,Vc=new so,mc=new Fn,Ml=[],Sl=[],Rl=new Float32Array(16),wl=new Float32Array(9),yl=new Float32Array(4);function _s(s,e,t){let i=s[0];if(i<=0||i>0)return s;let r=e*t,n=Ml[r];if(n===void 0&&(n=new Float32Array(r),Ml[r]=n),e!==0){i.toArray(n,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(n,o)}return n}function Ct(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function vt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Xn(s,e){let t=Sl[e];t===void 0&&(t=new Int32Array(e),Sl[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Wd(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function kd(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2fv(this.addr,e),vt(t,e)}}function jd(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;s.uniform3fv(this.addr,e),vt(t,e)}}function Jd(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4fv(this.addr,e),vt(t,e)}}function Ld(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(Ct(t,i))return;yl.set(i),s.uniformMatrix2fv(this.addr,!1,yl),vt(t,i)}}function Nd(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(Ct(t,i))return;wl.set(i),s.uniformMatrix3fv(this.addr,!1,wl),vt(t,i)}}function Hd(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(Ct(t,i))return;Rl.set(i),s.uniformMatrix4fv(this.addr,!1,Rl),vt(t,i)}}function Zd(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Xd(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2iv(this.addr,e),vt(t,e)}}function _d(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3iv(this.addr,e),vt(t,e)}}function $d(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4iv(this.addr,e),vt(t,e)}}function ef(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function tf(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2uiv(this.addr,e),vt(t,e)}}function sf(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3uiv(this.addr,e),vt(t,e)}}function rf(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4uiv(this.addr,e),vt(t,e)}}function nf(s,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let n=this.type===s.SAMPLER_2D_SHADOW?fc:dc;t.setTexture2D(e||n,r)}function af(s,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Vc,r)}function of(s,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||mc,r)}function Af(s,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ec,r)}function lf(s){switch(s){case 5126:return Wd;case 35664:return kd;case 35665:return jd;case 35666:return Jd;case 35674:return Ld;case 35675:return Nd;case 35676:return Hd;case 5124:case 35670:return Zd;case 35667:case 35671:return Xd;case 35668:case 35672:return _d;case 35669:case 35673:return $d;case 5125:return ef;case 36294:return tf;case 36295:return sf;case 36296:return rf;case 35678:case 36198:case 36298:case 36306:case 35682:return nf;case 35679:case 36299:case 36307:return af;case 35680:case 36300:case 36308:case 36293:return of;case 36289:case 36303:case 36311:case 36292:return Af}}function cf(s,e){s.uniform1fv(this.addr,e)}function hf(s,e){let t=_s(e,this.size,2);s.uniform2fv(this.addr,t)}function uf(s,e){let t=_s(e,this.size,3);s.uniform3fv(this.addr,t)}function gf(s,e){let t=_s(e,this.size,4);s.uniform4fv(this.addr,t)}function pf(s,e){let t=_s(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function df(s,e){let t=_s(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ff(s,e){let t=_s(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ef(s,e){s.uniform1iv(this.addr,e)}function Vf(s,e){s.uniform2iv(this.addr,e)}function mf(s,e){s.uniform3iv(this.addr,e)}function If(s,e){s.uniform4iv(this.addr,e)}function Cf(s,e){s.uniform1uiv(this.addr,e)}function vf(s,e){s.uniform2uiv(this.addr,e)}function xf(s,e){s.uniform3uiv(this.addr,e)}function Bf(s,e){s.uniform4uiv(this.addr,e)}function Mf(s,e,t){let i=this.cache,r=e.length,n=Xn(t,r);Ct(i,n)||(s.uniform1iv(this.addr,n),vt(i,n));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||dc,n[a])}function Sf(s,e,t){let i=this.cache,r=e.length,n=Xn(t,r);Ct(i,n)||(s.uniform1iv(this.addr,n),vt(i,n));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Vc,n[a])}function Rf(s,e,t){let i=this.cache,r=e.length,n=Xn(t,r);Ct(i,n)||(s.uniform1iv(this.addr,n),vt(i,n));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||mc,n[a])}function wf(s,e,t){let i=this.cache,r=e.length,n=Xn(t,r);Ct(i,n)||(s.uniform1iv(this.addr,n),vt(i,n));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ec,n[a])}function yf(s){switch(s){case 5126:return cf;case 35664:return hf;case 35665:return uf;case 35666:return gf;case 35674:return pf;case 35675:return df;case 35676:return ff;case 5124:case 35670:return Ef;case 35667:case 35671:return Vf;case 35668:case 35672:return mf;case 35669:case 35673:return If;case 5125:return Cf;case 36294:return vf;case 36295:return xf;case 36296:return Bf;case 35678:case 36198:case 36298:case 36306:case 35682:return Mf;case 35679:case 36299:case 36307:return Sf;case 35680:case 36300:case 36308:case 36293:return Rf;case 36289:case 36303:case 36311:case 36292:return wf}}var ao=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lf(t.type)}},oo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yf(t.type)}},Ao=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let n=0,a=r.length;n!==a;++n){let o=r[n];o.setValue(e,t[o.id],i)}}},ba=/(\w+)(\])?(\[|\.)?/g;function Yl(s,e){s.seq.push(e),s.map[e.id]=e}function Yf(s,e,t){let i=s.name,r=i.length;for(ba.lastIndex=0;;){let n=ba.exec(i),a=ba.lastIndex,o=n[1],A=n[2]==="]",c=n[3];if(A&&(o=o|0),c===void 0||c==="["&&a+2===r){Yl(t,c===void 0?new ao(o,s,e):new oo(o,s,e));break}else{let l=t.map[o];l===void 0&&(l=new Ao(o),Yl(t,l)),t=l}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let n=e.getActiveUniform(t,r),a=e.getUniformLocation(t,n.name);Yf(n,a,this)}}setValue(e,t,i,r){let n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,a=t.length;n!==a;++n){let o=t[n],A=i[o.id];A.needsUpdate!==!1&&o.setValue(e,A.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,n=e.length;r!==n;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Ul(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var Uf=37297,Qf=0;function Gf(s,e){let t=s.split(`
`),i=[],r=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let a=r;a<n;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function Ff(s){let e=_e.getPrimaries(_e.workingColorSpace),t=_e.getPrimaries(s),i;switch(e===t?i="":e===Sn&&t===Mn?i="LinearDisplayP3ToLinearSRGB":e===Mn&&t===Sn&&(i="LinearSRGBToLinearDisplayP3"),s){case Si:case Zn:return[i,"LinearTransferOETF"];case st:case Zo:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[i,"LinearTransferOETF"]}}function Ql(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=s.getShaderInfoLog(e).trim();if(i&&r==="")return"";let n=/ERROR: 0:(\d+)/.exec(r);if(n){let a=parseInt(n[1]);return t.toUpperCase()+`

`+r+`

`+Gf(s.getShaderSource(e),a)}else return r}function Kf(s,e){let t=Ff(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function zf(s,e){let t;switch(e){case qh:t="Linear";break;case Th:t="Reinhard";break;case bh:t="OptimizedCineon";break;case No:t="ACESFilmic";break;case kh:t="AgX";break;case Wh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Df(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ps).join(`
`)}function Pf(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ps).join(`
`)}function Of(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qf(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let n=s.getActiveAttrib(e,r),a=n.name,o=1;n.type===s.FLOAT_MAT2&&(o=2),n.type===s.FLOAT_MAT3&&(o=3),n.type===s.FLOAT_MAT4&&(o=4),t[a]={type:n.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ps(s){return s!==""}function Gl(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tf=/^[ \t]*#include +<([\w\d./]+)>/gm;function lo(s){return s.replace(Tf,Wf)}var bf=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Wf(s,e){let t=Oe[e];if(t===void 0){let i=bf.get(e);if(i!==void 0)t=Oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return lo(t)}var kf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kl(s){return s.replace(kf,jf)}function jf(s,e,t,i){let r="";for(let n=parseInt(e);n<parseInt(t);n++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return r}function zl(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Jf(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Xl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ph?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function Lf(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ks:case js:e="ENVMAP_TYPE_CUBE";break;case Hn:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Nf(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===js&&(e="ENVMAP_MODE_REFRACTION"),e}function Hf(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case _l:e="ENVMAP_BLENDING_MULTIPLY";break;case Ph:e="ENVMAP_BLENDING_MIX";break;case Oh:e="ENVMAP_BLENDING_ADD";break}return e}function Zf(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Xf(s,e,t,i){let r=s.getContext(),n=t.defines,a=t.vertexShader,o=t.fragmentShader,A=Jf(t),c=Lf(t),l=Nf(t),h=Hf(t),u=Zf(t),g=t.isWebGL2?"":Df(t),f=Pf(t),V=Of(n),d=r.createProgram(),p,m,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,V].filter(Ps).join(`
`),p.length>0&&(p+=`
`),m=[g,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,V].filter(Ps).join(`
`),m.length>0&&(m+=`
`)):(p=[zl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,V,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),m=[g,zl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,V,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Oi?zf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Kf("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),a=lo(a),a=Gl(a,t),a=Fl(a,t),o=lo(o),o=Gl(o,t),o=Fl(o,t),a=Kl(a),o=Kl(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let I=E+p+a,w=E+m+o,M=Ul(r,r.VERTEX_SHADER,I),B=Ul(r,r.FRAGMENT_SHADER,w);r.attachShader(d,M),r.attachShader(d,B),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function Y(K){if(s.debug.checkShaderErrors){let N=r.getProgramInfoLog(d).trim(),G=r.getShaderInfoLog(M).trim(),D=r.getShaderInfoLog(B).trim(),J=!0,j=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,d,M,B);else{let P=Ql(r,M,"vertex"),b=Ql(r,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Program Info Log: `+N+`
`+P+`
`+b)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(G===""||D==="")&&(j=!1);j&&(K.diagnostics={runnable:J,programLog:N,vertexShader:{log:G,prefix:p},fragmentShader:{log:D,prefix:m}})}r.deleteShader(M),r.deleteShader(B),C=new Ws(r,d),x=qf(r,d)}let C;this.getUniforms=function(){return C===void 0&&Y(this),C};let x;this.getAttributes=function(){return x===void 0&&Y(this),x};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(d,Uf)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qf++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=B,this}var _f=0,co=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ho(e),t.set(e,i)),i}},ho=class{constructor(e){this.id=_f++,this.code=e,this.usedTimes=0}};function $f(s,e,t,i,r,n,a){let o=new Er,A=new co,c=[],l=r.isWebGL2,h=r.logarithmicDepthBuffer,u=r.vertexTextures,g=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function V(C){return C===0?"uv":`uv${C}`}function d(C,x,F,K,N){let G=K.fog,D=N.geometry,J=C.isMeshStandardMaterial?K.environment:null,j=(C.isMeshStandardMaterial?t:e).get(C.envMap||J),P=j&&j.mapping===Hn?j.image.height:null,b=f[C.type];C.precision!==null&&(g=r.getMaxPrecision(C.precision),g!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",g,"instead."));let L=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,H=L!==void 0?L.length:0,he=0;D.morphAttributes.position!==void 0&&(he=1),D.morphAttributes.normal!==void 0&&(he=2),D.morphAttributes.color!==void 0&&(he=3);let W,$,Ve,pe;if(b){let pt=gi[b];W=pt.vertexShader,$=pt.fragmentShader}else W=C.vertexShader,$=C.fragmentShader,A.update(C),Ve=A.getVertexShaderID(C),pe=A.getFragmentShaderID(C);let me=s.getRenderTarget(),Qe=N.isInstancedMesh===!0,Me=N.isBatchedMesh===!0,Ce=!!C.map,Z=!!C.matcap,U=!!j,ae=!!C.aoMap,te=!!C.lightMap,X=!!C.bumpMap,ne=!!C.normalMap,ve=!!C.displacementMap,fe=!!C.emissiveMap,R=!!C.metalnessMap,v=!!C.roughnessMap,O=C.anisotropy>0,se=C.clearcoat>0,_=C.iridescence>0,re=C.sheen>0,Ie=C.transmission>0,ue=O&&!!C.anisotropyMap,de=se&&!!C.clearcoatMap,Se=se&&!!C.clearcoatNormalMap,Fe=se&&!!C.clearcoatRoughnessMap,ie=_&&!!C.iridescenceMap,Xe=_&&!!C.iridescenceThicknessMap,je=re&&!!C.sheenColorMap,Ge=re&&!!C.sheenRoughnessMap,Be=!!C.specularMap,Ee=!!C.specularColorMap,Pe=!!C.specularIntensityMap,Ze=Ie&&!!C.transmissionMap,At=Ie&&!!C.thicknessMap,be=!!C.gradientMap,oe=!!C.alphaMap,Q=C.alphaTest>0,Ae=!!C.alphaHash,ge=!!C.extensions,Ke=!!D.attributes.uv1,Re=!!D.attributes.uv2,et=!!D.attributes.uv3,tt=Oi;return C.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(tt=s.toneMapping),{isWebGL2:l,shaderID:b,shaderType:C.type,shaderName:C.name,vertexShader:W,fragmentShader:$,defines:C.defines,customVertexShaderID:Ve,customFragmentShaderID:pe,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:g,batching:Me,instancing:Qe,instancingColor:Qe&&N.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:me===null?s.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Si,map:Ce,matcap:Z,envMap:U,envMapMode:U&&j.mapping,envMapCubeUVHeight:P,aoMap:ae,lightMap:te,bumpMap:X,normalMap:ne,displacementMap:u&&ve,emissiveMap:fe,normalMapObjectSpace:ne&&C.normalMapType===iu,normalMapTangentSpace:ne&&C.normalMapType===Ac,metalnessMap:R,roughnessMap:v,anisotropy:O,anisotropyMap:ue,clearcoat:se,clearcoatMap:de,clearcoatNormalMap:Se,clearcoatRoughnessMap:Fe,iridescence:_,iridescenceMap:ie,iridescenceThicknessMap:Xe,sheen:re,sheenColorMap:je,sheenRoughnessMap:Ge,specularMap:Be,specularColorMap:Ee,specularIntensityMap:Pe,transmission:Ie,transmissionMap:Ze,thicknessMap:At,gradientMap:be,opaque:C.transparent===!1&&C.blending===qs,alphaMap:oe,alphaTest:Q,alphaHash:Ae,combine:C.combine,mapUv:Ce&&V(C.map.channel),aoMapUv:ae&&V(C.aoMap.channel),lightMapUv:te&&V(C.lightMap.channel),bumpMapUv:X&&V(C.bumpMap.channel),normalMapUv:ne&&V(C.normalMap.channel),displacementMapUv:ve&&V(C.displacementMap.channel),emissiveMapUv:fe&&V(C.emissiveMap.channel),metalnessMapUv:R&&V(C.metalnessMap.channel),roughnessMapUv:v&&V(C.roughnessMap.channel),anisotropyMapUv:ue&&V(C.anisotropyMap.channel),clearcoatMapUv:de&&V(C.clearcoatMap.channel),clearcoatNormalMapUv:Se&&V(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&V(C.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&V(C.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&V(C.iridescenceThicknessMap.channel),sheenColorMapUv:je&&V(C.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&V(C.sheenRoughnessMap.channel),specularMapUv:Be&&V(C.specularMap.channel),specularColorMapUv:Ee&&V(C.specularColorMap.channel),specularIntensityMapUv:Pe&&V(C.specularIntensityMap.channel),transmissionMapUv:Ze&&V(C.transmissionMap.channel),thicknessMapUv:At&&V(C.thicknessMap.channel),alphaMapUv:oe&&V(C.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ne||O),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:Ke,vertexUv2s:Re,vertexUv3s:et,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Ce||oe),fog:!!G,useFog:C.fog===!0,fogExp2:G&&G.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:N.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:he,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:C.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:tt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Ce&&C.map.isVideoTexture===!0&&_e.getTransfer(C.map.colorSpace)===rt,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===It,flipSided:C.side===qt,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionDerivatives:ge&&C.extensions.derivatives===!0,extensionFragDepth:ge&&C.extensions.fragDepth===!0,extensionDrawBuffers:ge&&C.extensions.drawBuffers===!0,extensionShaderTextureLOD:ge&&C.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ge&&C.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:l||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()}}function p(C){let x=[];if(C.shaderID?x.push(C.shaderID):(x.push(C.customVertexShaderID),x.push(C.customFragmentShaderID)),C.defines!==void 0)for(let F in C.defines)x.push(F),x.push(C.defines[F]);return C.isRawShaderMaterial===!1&&(m(x,C),E(x,C),x.push(s.outputColorSpace)),x.push(C.customProgramCacheKey),x.join()}function m(C,x){C.push(x.precision),C.push(x.outputColorSpace),C.push(x.envMapMode),C.push(x.envMapCubeUVHeight),C.push(x.mapUv),C.push(x.alphaMapUv),C.push(x.lightMapUv),C.push(x.aoMapUv),C.push(x.bumpMapUv),C.push(x.normalMapUv),C.push(x.displacementMapUv),C.push(x.emissiveMapUv),C.push(x.metalnessMapUv),C.push(x.roughnessMapUv),C.push(x.anisotropyMapUv),C.push(x.clearcoatMapUv),C.push(x.clearcoatNormalMapUv),C.push(x.clearcoatRoughnessMapUv),C.push(x.iridescenceMapUv),C.push(x.iridescenceThicknessMapUv),C.push(x.sheenColorMapUv),C.push(x.sheenRoughnessMapUv),C.push(x.specularMapUv),C.push(x.specularColorMapUv),C.push(x.specularIntensityMapUv),C.push(x.transmissionMapUv),C.push(x.thicknessMapUv),C.push(x.combine),C.push(x.fogExp2),C.push(x.sizeAttenuation),C.push(x.morphTargetsCount),C.push(x.morphAttributeCount),C.push(x.numDirLights),C.push(x.numPointLights),C.push(x.numSpotLights),C.push(x.numSpotLightMaps),C.push(x.numHemiLights),C.push(x.numRectAreaLights),C.push(x.numDirLightShadows),C.push(x.numPointLightShadows),C.push(x.numSpotLightShadows),C.push(x.numSpotLightShadowsWithMaps),C.push(x.numLightProbes),C.push(x.shadowMapType),C.push(x.toneMapping),C.push(x.numClippingPlanes),C.push(x.numClipIntersection),C.push(x.depthPacking)}function E(C,x){o.disableAll(),x.isWebGL2&&o.enable(0),x.supportsVertexTextures&&o.enable(1),x.instancing&&o.enable(2),x.instancingColor&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),C.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.skinning&&o.enable(4),x.morphTargets&&o.enable(5),x.morphNormals&&o.enable(6),x.morphColors&&o.enable(7),x.premultipliedAlpha&&o.enable(8),x.shadowMapEnabled&&o.enable(9),x.useLegacyLights&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),C.push(o.mask)}function I(C){let x=f[C.type],F;if(x){let K=gi[x];F=Tu.clone(K.uniforms)}else F=C.uniforms;return F}function w(C,x){let F;for(let K=0,N=c.length;K<N;K++){let G=c[K];if(G.cacheKey===x){F=G,++F.usedTimes;break}}return F===void 0&&(F=new Xf(s,x,C,n),c.push(F)),F}function M(C){if(--C.usedTimes===0){let x=c.indexOf(C);c[x]=c[c.length-1],c.pop(),C.destroy()}}function B(C){A.remove(C)}function Y(){A.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:I,acquireProgram:w,releaseProgram:M,releaseShaderCache:B,programs:c,dispose:Y}}function eE(){let s=new WeakMap;function e(n){let a=s.get(n);return a===void 0&&(a={},s.set(n,a)),a}function t(n){s.delete(n)}function i(n,a,o){s.get(n)[a]=o}function r(){s=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function tE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Dl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Pl(){let s=[],e=0,t=[],i=[],r=[];function n(){e=0,t.length=0,i.length=0,r.length=0}function a(h,u,g,f,V,d){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:g,groupOrder:f,renderOrder:h.renderOrder,z:V,group:d},s[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=g,p.groupOrder=f,p.renderOrder=h.renderOrder,p.z=V,p.group=d),e++,p}function o(h,u,g,f,V,d){let p=a(h,u,g,f,V,d);g.transmission>0?i.push(p):g.transparent===!0?r.push(p):t.push(p)}function A(h,u,g,f,V,d){let p=a(h,u,g,f,V,d);g.transmission>0?i.unshift(p):g.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,u){t.length>1&&t.sort(h||tE),i.length>1&&i.sort(u||Dl),r.length>1&&r.sort(u||Dl)}function l(){for(let h=e,u=s.length;h<u;h++){let g=s[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:n,push:o,unshift:A,finish:l,sort:c}}function iE(){let s=new WeakMap;function e(i,r){let n=s.get(i),a;return n===void 0?(a=new Pl,s.set(i,[a])):r>=n.length?(a=new Pl,n.push(a)):a=n[r],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function sE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new y,color:new ye};break;case"SpotLight":t={position:new y,direction:new y,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new y,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new y,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new y,halfWidth:new y,halfHeight:new y};break}return s[e.id]=t,t}}}function rE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var nE=0;function aE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function oE(s,e){let t=new sE,i=rE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)r.probe.push(new y);let n=new y,a=new ze,o=new ze;function A(l,h){let u=0,g=0,f=0;for(let K=0;K<9;K++)r.probe[K].set(0,0,0);let V=0,d=0,p=0,m=0,E=0,I=0,w=0,M=0,B=0,Y=0,C=0;l.sort(aE);let x=h===!0?Math.PI:1;for(let K=0,N=l.length;K<N;K++){let G=l[K],D=G.color,J=G.intensity,j=G.distance,P=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)u+=D.r*J*x,g+=D.g*J*x,f+=D.b*J*x;else if(G.isLightProbe){for(let b=0;b<9;b++)r.probe[b].addScaledVector(G.sh.coefficients[b],J);C++}else if(G.isDirectionalLight){let b=t.get(G);if(b.color.copy(G.color).multiplyScalar(G.intensity*x),G.castShadow){let L=G.shadow,H=i.get(G);H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize=L.mapSize,r.directionalShadow[V]=H,r.directionalShadowMap[V]=P,r.directionalShadowMatrix[V]=G.shadow.matrix,I++}r.directional[V]=b,V++}else if(G.isSpotLight){let b=t.get(G);b.position.setFromMatrixPosition(G.matrixWorld),b.color.copy(D).multiplyScalar(J*x),b.distance=j,b.coneCos=Math.cos(G.angle),b.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),b.decay=G.decay,r.spot[p]=b;let L=G.shadow;if(G.map&&(r.spotLightMap[B]=G.map,B++,L.updateMatrices(G),G.castShadow&&Y++),r.spotLightMatrix[p]=L.matrix,G.castShadow){let H=i.get(G);H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize=L.mapSize,r.spotShadow[p]=H,r.spotShadowMap[p]=P,M++}p++}else if(G.isRectAreaLight){let b=t.get(G);b.color.copy(D).multiplyScalar(J),b.halfWidth.set(G.width*.5,0,0),b.halfHeight.set(0,G.height*.5,0),r.rectArea[m]=b,m++}else if(G.isPointLight){let b=t.get(G);if(b.color.copy(G.color).multiplyScalar(G.intensity*x),b.distance=G.distance,b.decay=G.decay,G.castShadow){let L=G.shadow,H=i.get(G);H.shadowBias=L.bias,H.shadowNormalBias=L.normalBias,H.shadowRadius=L.radius,H.shadowMapSize=L.mapSize,H.shadowCameraNear=L.camera.near,H.shadowCameraFar=L.camera.far,r.pointShadow[d]=H,r.pointShadowMap[d]=P,r.pointShadowMatrix[d]=G.shadow.matrix,w++}r.point[d]=b,d++}else if(G.isHemisphereLight){let b=t.get(G);b.skyColor.copy(G.color).multiplyScalar(J*x),b.groundColor.copy(G.groundColor).multiplyScalar(J*x),r.hemi[E]=b,E++}}m>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=le.LTC_FLOAT_1,r.rectAreaLTC2=le.LTC_FLOAT_2):(r.rectAreaLTC1=le.LTC_HALF_1,r.rectAreaLTC2=le.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=le.LTC_FLOAT_1,r.rectAreaLTC2=le.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=le.LTC_HALF_1,r.rectAreaLTC2=le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=u,r.ambient[1]=g,r.ambient[2]=f;let F=r.hash;(F.directionalLength!==V||F.pointLength!==d||F.spotLength!==p||F.rectAreaLength!==m||F.hemiLength!==E||F.numDirectionalShadows!==I||F.numPointShadows!==w||F.numSpotShadows!==M||F.numSpotMaps!==B||F.numLightProbes!==C)&&(r.directional.length=V,r.spot.length=p,r.rectArea.length=m,r.point.length=d,r.hemi.length=E,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=w,r.pointShadowMap.length=w,r.spotShadow.length=M,r.spotShadowMap.length=M,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=w,r.spotLightMatrix.length=M+B-Y,r.spotLightMap.length=B,r.numSpotLightShadowsWithMaps=Y,r.numLightProbes=C,F.directionalLength=V,F.pointLength=d,F.spotLength=p,F.rectAreaLength=m,F.hemiLength=E,F.numDirectionalShadows=I,F.numPointShadows=w,F.numSpotShadows=M,F.numSpotMaps=B,F.numLightProbes=C,r.version=nE++)}function c(l,h){let u=0,g=0,f=0,V=0,d=0,p=h.matrixWorldInverse;for(let m=0,E=l.length;m<E;m++){let I=l[m];if(I.isDirectionalLight){let w=r.directional[u];w.direction.setFromMatrixPosition(I.matrixWorld),n.setFromMatrixPosition(I.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(p),u++}else if(I.isSpotLight){let w=r.spot[f];w.position.setFromMatrixPosition(I.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(I.matrixWorld),n.setFromMatrixPosition(I.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(p),f++}else if(I.isRectAreaLight){let w=r.rectArea[V];w.position.setFromMatrixPosition(I.matrixWorld),w.position.applyMatrix4(p),o.identity(),a.copy(I.matrixWorld),a.premultiply(p),o.extractRotation(a),w.halfWidth.set(I.width*.5,0,0),w.halfHeight.set(0,I.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),V++}else if(I.isPointLight){let w=r.point[g];w.position.setFromMatrixPosition(I.matrixWorld),w.position.applyMatrix4(p),g++}else if(I.isHemisphereLight){let w=r.hemi[d];w.direction.setFromMatrixPosition(I.matrixWorld),w.direction.transformDirection(p),d++}}}return{setup:A,setupView:c,state:r}}function Ol(s,e){let t=new oE(s,e),i=[],r=[];function n(){i.length=0,r.length=0}function a(l){i.push(l)}function o(l){r.push(l)}function A(l){t.setup(i,l)}function c(l){t.setupView(i,l)}return{init:n,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:A,setupLightsView:c,pushLight:a,pushShadow:o}}function AE(s,e){let t=new WeakMap;function i(n,a=0){let o=t.get(n),A;return o===void 0?(A=new Ol(s,e),t.set(n,[A])):a>=o.length?(A=new Ol(s,e),o.push(A)):A=o[a],A}function r(){t=new WeakMap}return{get:i,dispose:r}}var uo=class extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},go=class extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},lE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function hE(s,e,t){let i=new Ns,r=new ee,n=new ee,a=new Et,o=new uo({depthPacking:tu}),A=new go,c={},l=t.maxTextureSize,h={[pi]:qt,[qt]:pi,[It]:It},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:lE,fragmentShader:cE}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let f=new ct;f.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let V=new Je(f,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xl;let p=this.type;this.render=function(M,B,Y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;let C=s.getRenderTarget(),x=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),K=s.state;K.setBlending(Pi),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let N=p!==xi&&this.type===xi,G=p===xi&&this.type!==xi;for(let D=0,J=M.length;D<J;D++){let j=M[D],P=j.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;r.copy(P.mapSize);let b=P.getFrameExtents();if(r.multiply(b),n.copy(P.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(n.x=Math.floor(l/b.x),r.x=n.x*b.x,P.mapSize.x=n.x),r.y>l&&(n.y=Math.floor(l/b.y),r.y=n.y*b.y,P.mapSize.y=n.y)),P.map===null||N===!0||G===!0){let H=this.type!==xi?{minFilter:Rt,magFilter:Rt}:{};P.map!==null&&P.map.dispose(),P.map=new Ri(r.x,r.y,H),P.map.texture.name=j.name+".shadowMap",P.camera.updateProjectionMatrix()}s.setRenderTarget(P.map),s.clear();let L=P.getViewportCount();for(let H=0;H<L;H++){let he=P.getViewport(H);a.set(n.x*he.x,n.y*he.y,n.x*he.z,n.y*he.w),K.viewport(a),P.updateMatrices(j,H),i=P.getFrustum(),I(B,Y,P.camera,j,this.type)}P.isPointLightShadow!==!0&&this.type===xi&&m(P,Y),P.needsUpdate=!1}p=this.type,d.needsUpdate=!1,s.setRenderTarget(C,x,F)};function m(M,B){let Y=e.update(V);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ri(r.x,r.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(B,null,Y,u,V,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value=M.mapSize,g.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(B,null,Y,g,V,null)}function E(M,B,Y,C){let x=null,F=Y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)x=F;else if(x=Y.isPointLight===!0?A:o,s.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let K=x.uuid,N=B.uuid,G=c[K];G===void 0&&(G={},c[K]=G);let D=G[N];D===void 0&&(D=x.clone(),G[N]=D,B.addEventListener("dispose",w)),x=D}if(x.visible=B.visible,x.wireframe=B.wireframe,C===xi?x.side=B.shadowSide!==null?B.shadowSide:B.side:x.side=B.shadowSide!==null?B.shadowSide:h[B.side],x.alphaMap=B.alphaMap,x.alphaTest=B.alphaTest,x.map=B.map,x.clipShadows=B.clipShadows,x.clippingPlanes=B.clippingPlanes,x.clipIntersection=B.clipIntersection,x.displacementMap=B.displacementMap,x.displacementScale=B.displacementScale,x.displacementBias=B.displacementBias,x.wireframeLinewidth=B.wireframeLinewidth,x.linewidth=B.linewidth,Y.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let K=s.properties.get(x);K.light=Y}return x}function I(M,B,Y,C,x){if(M.visible===!1)return;if(M.layers.test(B.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&x===xi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld);let K=e.update(M),N=M.material;if(Array.isArray(N)){let G=K.groups;for(let D=0,J=G.length;D<J;D++){let j=G[D],P=N[j.materialIndex];if(P&&P.visible){let b=E(M,P,C,x);M.onBeforeShadow(s,M,B,Y,K,b,j),s.renderBufferDirect(Y,null,K,b,M,j),M.onAfterShadow(s,M,B,Y,K,b,j)}}}else if(N.visible){let G=E(M,N,C,x);M.onBeforeShadow(s,M,B,Y,K,G,null),s.renderBufferDirect(Y,null,K,G,M,null),M.onAfterShadow(s,M,B,Y,K,G,null)}}let F=M.children;for(let K=0,N=F.length;K<N;K++)I(F[K],B,Y,C,x)}function w(M){M.target.removeEventListener("dispose",w);for(let B in c){let Y=c[B],C=M.target.uuid;C in Y&&(Y[C].dispose(),delete Y[C])}}}function uE(s,e,t){let i=t.isWebGL2;function r(){let Q=!1,Ae=new Et,ge=null,Ke=new Et(0,0,0,0);return{setMask:function(Re){ge!==Re&&!Q&&(s.colorMask(Re,Re,Re,Re),ge=Re)},setLocked:function(Re){Q=Re},setClear:function(Re,et,tt,pt,Jt){Jt===!0&&(Re*=pt,et*=pt,tt*=pt),Ae.set(Re,et,tt,pt),Ke.equals(Ae)===!1&&(s.clearColor(Re,et,tt,pt),Ke.copy(Ae))},reset:function(){Q=!1,ge=null,Ke.set(-1,0,0,0)}}}function n(){let Q=!1,Ae=null,ge=null,Ke=null;return{setTest:function(Re){Re?Me(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(Re){Ae!==Re&&!Q&&(s.depthMask(Re),Ae=Re)},setFunc:function(Re){if(ge!==Re){switch(Re){case Uh:s.depthFunc(s.NEVER);break;case Qh:s.depthFunc(s.ALWAYS);break;case Gh:s.depthFunc(s.LESS);break;case Cn:s.depthFunc(s.LEQUAL);break;case Fh:s.depthFunc(s.EQUAL);break;case Kh:s.depthFunc(s.GEQUAL);break;case zh:s.depthFunc(s.GREATER);break;case Dh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=Re}},setLocked:function(Re){Q=Re},setClear:function(Re){Ke!==Re&&(s.clearDepth(Re),Ke=Re)},reset:function(){Q=!1,Ae=null,ge=null,Ke=null}}}function a(){let Q=!1,Ae=null,ge=null,Ke=null,Re=null,et=null,tt=null,pt=null,Jt=null;return{setTest:function(it){Q||(it?Me(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(it){Ae!==it&&!Q&&(s.stencilMask(it),Ae=it)},setFunc:function(it,Gt,ui){(ge!==it||Ke!==Gt||Re!==ui)&&(s.stencilFunc(it,Gt,ui),ge=it,Ke=Gt,Re=ui)},setOp:function(it,Gt,ui){(et!==it||tt!==Gt||pt!==ui)&&(s.stencilOp(it,Gt,ui),et=it,tt=Gt,pt=ui)},setLocked:function(it){Q=it},setClear:function(it){Jt!==it&&(s.clearStencil(it),Jt=it)},reset:function(){Q=!1,Ae=null,ge=null,Ke=null,Re=null,et=null,tt=null,pt=null,Jt=null}}}let o=new r,A=new n,c=new a,l=new WeakMap,h=new WeakMap,u={},g={},f=new WeakMap,V=[],d=null,p=!1,m=null,E=null,I=null,w=null,M=null,B=null,Y=null,C=new ye(0,0,0),x=0,F=!1,K=null,N=null,G=null,D=null,J=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,b=0,L=s.getParameter(s.VERSION);L.indexOf("WebGL")!==-1?(b=parseFloat(/^WebGL (\d)/.exec(L)[1]),P=b>=1):L.indexOf("OpenGL ES")!==-1&&(b=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),P=b>=2);let H=null,he={},W=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),Ve=new Et().fromArray(W),pe=new Et().fromArray($);function me(Q,Ae,ge,Ke){let Re=new Uint8Array(4),et=s.createTexture();s.bindTexture(Q,et),s.texParameteri(Q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let tt=0;tt<ge;tt++)i&&(Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY)?s.texImage3D(Ae,0,s.RGBA,1,1,Ke,0,s.RGBA,s.UNSIGNED_BYTE,Re):s.texImage2D(Ae+tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Re);return et}let Qe={};Qe[s.TEXTURE_2D]=me(s.TEXTURE_2D,s.TEXTURE_2D,1),Qe[s.TEXTURE_CUBE_MAP]=me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Qe[s.TEXTURE_2D_ARRAY]=me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Qe[s.TEXTURE_3D]=me(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),A.setClear(1),c.setClear(0),Me(s.DEPTH_TEST),A.setFunc(Cn),fe(!1),R(VA),Me(s.CULL_FACE),ne(Pi);function Me(Q){u[Q]!==!0&&(s.enable(Q),u[Q]=!0)}function Ce(Q){u[Q]!==!1&&(s.disable(Q),u[Q]=!1)}function Z(Q,Ae){return g[Q]!==Ae?(s.bindFramebuffer(Q,Ae),g[Q]=Ae,i&&(Q===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Ae),Q===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Ae)),!0):!1}function U(Q,Ae){let ge=V,Ke=!1;if(Q)if(ge=f.get(Ae),ge===void 0&&(ge=[],f.set(Ae,ge)),Q.isWebGLMultipleRenderTargets){let Re=Q.texture;if(ge.length!==Re.length||ge[0]!==s.COLOR_ATTACHMENT0){for(let et=0,tt=Re.length;et<tt;et++)ge[et]=s.COLOR_ATTACHMENT0+et;ge.length=Re.length,Ke=!0}}else ge[0]!==s.COLOR_ATTACHMENT0&&(ge[0]=s.COLOR_ATTACHMENT0,Ke=!0);else ge[0]!==s.BACK&&(ge[0]=s.BACK,Ke=!0);Ke&&(t.isWebGL2?s.drawBuffers(ge):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ge))}function ae(Q){return d!==Q?(s.useProgram(Q),d=Q,!0):!1}let te={[es]:s.FUNC_ADD,[fh]:s.FUNC_SUBTRACT,[Eh]:s.FUNC_REVERSE_SUBTRACT};if(i)te[vA]=s.MIN,te[xA]=s.MAX;else{let Q=e.get("EXT_blend_minmax");Q!==null&&(te[vA]=Q.MIN_EXT,te[xA]=Q.MAX_EXT)}let X={[Vh]:s.ZERO,[mh]:s.ONE,[Ih]:s.SRC_COLOR,[Na]:s.SRC_ALPHA,[Sh]:s.SRC_ALPHA_SATURATE,[Bh]:s.DST_COLOR,[vh]:s.DST_ALPHA,[Ch]:s.ONE_MINUS_SRC_COLOR,[Ha]:s.ONE_MINUS_SRC_ALPHA,[Mh]:s.ONE_MINUS_DST_COLOR,[xh]:s.ONE_MINUS_DST_ALPHA,[Rh]:s.CONSTANT_COLOR,[wh]:s.ONE_MINUS_CONSTANT_COLOR,[yh]:s.CONSTANT_ALPHA,[Yh]:s.ONE_MINUS_CONSTANT_ALPHA};function ne(Q,Ae,ge,Ke,Re,et,tt,pt,Jt,it){if(Q===Pi){p===!0&&(Ce(s.BLEND),p=!1);return}if(p===!1&&(Me(s.BLEND),p=!0),Q!==dh){if(Q!==m||it!==F){if((E!==es||M!==es)&&(s.blendEquation(s.FUNC_ADD),E=es,M=es),it)switch(Q){case qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mA:s.blendFunc(s.ONE,s.ONE);break;case IA:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case CA:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mA:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case IA:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case CA:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}I=null,w=null,B=null,Y=null,C.set(0,0,0),x=0,m=Q,F=it}return}Re=Re||Ae,et=et||ge,tt=tt||Ke,(Ae!==E||Re!==M)&&(s.blendEquationSeparate(te[Ae],te[Re]),E=Ae,M=Re),(ge!==I||Ke!==w||et!==B||tt!==Y)&&(s.blendFuncSeparate(X[ge],X[Ke],X[et],X[tt]),I=ge,w=Ke,B=et,Y=tt),(pt.equals(C)===!1||Jt!==x)&&(s.blendColor(pt.r,pt.g,pt.b,Jt),C.copy(pt),x=Jt),m=Q,F=!1}function ve(Q,Ae){Q.side===It?Ce(s.CULL_FACE):Me(s.CULL_FACE);let ge=Q.side===qt;Ae&&(ge=!ge),fe(ge),Q.blending===qs&&Q.transparent===!1?ne(Pi):ne(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),A.setFunc(Q.depthFunc),A.setTest(Q.depthTest),A.setMask(Q.depthWrite),o.setMask(Q.colorWrite);let Ke=Q.stencilWrite;c.setTest(Ke),Ke&&(c.setMask(Q.stencilWriteMask),c.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),c.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),O(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?Me(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function fe(Q){K!==Q&&(Q?s.frontFace(s.CW):s.frontFace(s.CCW),K=Q)}function R(Q){Q!==uh?(Me(s.CULL_FACE),Q!==N&&(Q===VA?s.cullFace(s.BACK):Q===gh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),N=Q}function v(Q){Q!==G&&(P&&s.lineWidth(Q),G=Q)}function O(Q,Ae,ge){Q?(Me(s.POLYGON_OFFSET_FILL),(D!==Ae||J!==ge)&&(s.polygonOffset(Ae,ge),D=Ae,J=ge)):Ce(s.POLYGON_OFFSET_FILL)}function se(Q){Q?Me(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function _(Q){Q===void 0&&(Q=s.TEXTURE0+j-1),H!==Q&&(s.activeTexture(Q),H=Q)}function re(Q,Ae,ge){ge===void 0&&(H===null?ge=s.TEXTURE0+j-1:ge=H);let Ke=he[ge];Ke===void 0&&(Ke={type:void 0,texture:void 0},he[ge]=Ke),(Ke.type!==Q||Ke.texture!==Ae)&&(H!==ge&&(s.activeTexture(ge),H=ge),s.bindTexture(Q,Ae||Qe[Q]),Ke.type=Q,Ke.texture=Ae)}function Ie(){let Q=he[H];Q!==void 0&&Q.type!==void 0&&(s.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function ue(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function de(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Se(){try{s.texSubImage2D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Fe(){try{s.texSubImage3D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ie(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Xe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function je(){try{s.texStorage2D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ge(){try{s.texStorage3D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Be(){try{s.texImage2D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ee(){try{s.texImage3D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Pe(Q){Ve.equals(Q)===!1&&(s.scissor(Q.x,Q.y,Q.z,Q.w),Ve.copy(Q))}function Ze(Q){pe.equals(Q)===!1&&(s.viewport(Q.x,Q.y,Q.z,Q.w),pe.copy(Q))}function At(Q,Ae){let ge=h.get(Ae);ge===void 0&&(ge=new WeakMap,h.set(Ae,ge));let Ke=ge.get(Q);Ke===void 0&&(Ke=s.getUniformBlockIndex(Ae,Q.name),ge.set(Q,Ke))}function be(Q,Ae){let ge=h.get(Ae).get(Q);l.get(Ae)!==ge&&(s.uniformBlockBinding(Ae,ge,Q.__bindingPointIndex),l.set(Ae,ge))}function oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),i===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},H=null,he={},g={},f=new WeakMap,V=[],d=null,p=!1,m=null,E=null,I=null,w=null,M=null,B=null,Y=null,C=new ye(0,0,0),x=0,F=!1,K=null,N=null,G=null,D=null,J=null,Ve.set(0,0,s.canvas.width,s.canvas.height),pe.set(0,0,s.canvas.width,s.canvas.height),o.reset(),A.reset(),c.reset()}return{buffers:{color:o,depth:A,stencil:c},enable:Me,disable:Ce,bindFramebuffer:Z,drawBuffers:U,useProgram:ae,setBlending:ne,setMaterial:ve,setFlipSided:fe,setCullFace:R,setLineWidth:v,setPolygonOffset:O,setScissorTest:se,activeTexture:_,bindTexture:re,unbindTexture:Ie,compressedTexImage2D:ue,compressedTexImage3D:de,texImage2D:Be,texImage3D:Ee,updateUBOMapping:At,uniformBlockBinding:be,texStorage2D:je,texStorage3D:Ge,texSubImage2D:Se,texSubImage3D:Fe,compressedTexSubImage2D:ie,compressedTexSubImage3D:Xe,scissor:Pe,viewport:Ze,reset:oe}}function gE(s,e,t,i,r,n,a){let o=r.isWebGL2,A=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new WeakMap,h,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,v){return g?new OffscreenCanvas(R,v):fr("canvas")}function V(R,v,O,se){let _=1;if((R.width>se||R.height>se)&&(_=se/Math.max(R.width,R.height)),_<1||v===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let re=v?wn:Math.floor,Ie=re(_*R.width),ue=re(_*R.height);h===void 0&&(h=f(Ie,ue));let de=O?f(Ie,ue):h;return de.width=Ie,de.height=ue,de.getContext("2d").drawImage(R,0,0,Ie,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Ie+"x"+ue+")."),de}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function d(R){return to(R.width)&&to(R.height)}function p(R){return o?!1:R.wrapS!==si||R.wrapT!==si||R.minFilter!==Rt&&R.minFilter!==lt}function m(R,v){return R.generateMipmaps&&v&&R.minFilter!==Rt&&R.minFilter!==lt}function E(R){s.generateMipmap(R)}function I(R,v,O,se,_=!1){if(o===!1)return v;if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let re=v;if(v===s.RED&&(O===s.FLOAT&&(re=s.R32F),O===s.HALF_FLOAT&&(re=s.R16F),O===s.UNSIGNED_BYTE&&(re=s.R8)),v===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(re=s.R8UI),O===s.UNSIGNED_SHORT&&(re=s.R16UI),O===s.UNSIGNED_INT&&(re=s.R32UI),O===s.BYTE&&(re=s.R8I),O===s.SHORT&&(re=s.R16I),O===s.INT&&(re=s.R32I)),v===s.RG&&(O===s.FLOAT&&(re=s.RG32F),O===s.HALF_FLOAT&&(re=s.RG16F),O===s.UNSIGNED_BYTE&&(re=s.RG8)),v===s.RGBA){let Ie=_?Bn:_e.getTransfer(se);O===s.FLOAT&&(re=s.RGBA32F),O===s.HALF_FLOAT&&(re=s.RGBA16F),O===s.UNSIGNED_BYTE&&(re=Ie===rt?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(re=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(re=s.RGB5_A1)}return(re===s.R16F||re===s.R32F||re===s.RG16F||re===s.RG32F||re===s.RGBA16F||re===s.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function w(R,v,O){return m(R,O)===!0||R.isFramebufferTexture&&R.minFilter!==Rt&&R.minFilter!==lt?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function M(R){return R===Rt||R===BA||R===pa?s.NEAREST:s.LINEAR}function B(R){let v=R.target;v.removeEventListener("dispose",B),C(v),v.isVideoTexture&&l.delete(v)}function Y(R){let v=R.target;v.removeEventListener("dispose",Y),F(v)}function C(R){let v=i.get(R);if(v.__webglInit===void 0)return;let O=R.source,se=u.get(O);if(se){let _=se[v.__cacheKey];_.usedTimes--,_.usedTimes===0&&x(R),Object.keys(se).length===0&&u.delete(O)}i.remove(R)}function x(R){let v=i.get(R);s.deleteTexture(v.__webglTexture);let O=R.source,se=u.get(O);delete se[v.__cacheKey],a.memory.textures--}function F(R){let v=R.texture,O=i.get(R),se=i.get(v);if(se.__webglTexture!==void 0&&(s.deleteTexture(se.__webglTexture),a.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let _=0;_<6;_++){if(Array.isArray(O.__webglFramebuffer[_]))for(let re=0;re<O.__webglFramebuffer[_].length;re++)s.deleteFramebuffer(O.__webglFramebuffer[_][re]);else s.deleteFramebuffer(O.__webglFramebuffer[_]);O.__webglDepthbuffer&&s.deleteRenderbuffer(O.__webglDepthbuffer[_])}else{if(Array.isArray(O.__webglFramebuffer))for(let _=0;_<O.__webglFramebuffer.length;_++)s.deleteFramebuffer(O.__webglFramebuffer[_]);else s.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&s.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&s.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let _=0;_<O.__webglColorRenderbuffer.length;_++)O.__webglColorRenderbuffer[_]&&s.deleteRenderbuffer(O.__webglColorRenderbuffer[_]);O.__webglDepthRenderbuffer&&s.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let _=0,re=v.length;_<re;_++){let Ie=i.get(v[_]);Ie.__webglTexture&&(s.deleteTexture(Ie.__webglTexture),a.memory.textures--),i.remove(v[_])}i.remove(v),i.remove(R)}let K=0;function N(){K=0}function G(){let R=K;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),K+=1,R}function D(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function J(R,v){let O=i.get(R);if(R.isVideoTexture&&ve(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){let se=R.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(O,R,v);return}}t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+v)}function j(R,v){let O=i.get(R);if(R.version>0&&O.__version!==R.version){Ve(O,R,v);return}t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+v)}function P(R,v){let O=i.get(R);if(R.version>0&&O.__version!==R.version){Ve(O,R,v);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+v)}function b(R,v){let O=i.get(R);if(R.version>0&&O.__version!==R.version){pe(O,R,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+v)}let L={[_a]:s.REPEAT,[si]:s.CLAMP_TO_EDGE,[$a]:s.MIRRORED_REPEAT},H={[Rt]:s.NEAREST,[BA]:s.NEAREST_MIPMAP_NEAREST,[pa]:s.NEAREST_MIPMAP_LINEAR,[lt]:s.LINEAR,[jh]:s.LINEAR_MIPMAP_NEAREST,[As]:s.LINEAR_MIPMAP_LINEAR},he={[su]:s.NEVER,[lu]:s.ALWAYS,[ru]:s.LESS,[lc]:s.LEQUAL,[nu]:s.EQUAL,[Au]:s.GEQUAL,[au]:s.GREATER,[ou]:s.NOTEQUAL};function W(R,v,O){if(O?(s.texParameteri(R,s.TEXTURE_WRAP_S,L[v.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,L[v.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,L[v.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,H[v.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,H[v.minFilter])):(s.texParameteri(R,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(R,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(v.wrapS!==si||v.wrapT!==si)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(R,s.TEXTURE_MAG_FILTER,M(v.magFilter)),s.texParameteri(R,s.TEXTURE_MIN_FILTER,M(v.minFilter)),v.minFilter!==Rt&&v.minFilter!==lt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,he[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let se=e.get("EXT_texture_filter_anisotropic");if(v.magFilter===Rt||v.minFilter!==pa&&v.minFilter!==As||v.type===Di&&e.has("OES_texture_float_linear")===!1||o===!1&&v.type===pr&&e.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||i.get(v).__currentAnisotropy)&&(s.texParameterf(R,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy)}}function $(R,v){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",B));let se=v.source,_=u.get(se);_===void 0&&(_={},u.set(se,_));let re=D(v);if(re!==R.__cacheKey){_[re]===void 0&&(_[re]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),_[re].usedTimes++;let Ie=_[R.__cacheKey];Ie!==void 0&&(_[R.__cacheKey].usedTimes--,Ie.usedTimes===0&&x(v)),R.__cacheKey=re,R.__webglTexture=_[re].texture}return O}function Ve(R,v,O){let se=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=s.TEXTURE_3D);let _=$(R,v),re=v.source;t.bindTexture(se,R.__webglTexture,s.TEXTURE0+O);let Ie=i.get(re);if(re.version!==Ie.__version||_===!0){t.activeTexture(s.TEXTURE0+O);let ue=_e.getPrimaries(_e.workingColorSpace),de=v.colorSpace===Zt?null:_e.getPrimaries(v.colorSpace),Se=v.colorSpace===Zt||ue===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Fe=p(v)&&d(v.image)===!1,ie=V(v.image,Fe,!1,r.maxTextureSize);ie=fe(v,ie);let Xe=d(ie)||o,je=n.convert(v.format,v.colorSpace),Ge=n.convert(v.type),Be=I(v.internalFormat,je,Ge,v.colorSpace,v.isVideoTexture);W(se,v,Xe);let Ee,Pe=v.mipmaps,Ze=o&&v.isVideoTexture!==!0&&Be!==ac,At=Ie.__version===void 0||_===!0,be=w(v,ie,Xe);if(v.isDepthTexture)Be=s.DEPTH_COMPONENT,o?v.type===Di?Be=s.DEPTH_COMPONENT32F:v.type===zi?Be=s.DEPTH_COMPONENT24:v.type===ns?Be=s.DEPTH24_STENCIL8:Be=s.DEPTH_COMPONENT16:v.type===Di&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===as&&Be===s.DEPTH_COMPONENT&&v.type!==Ho&&v.type!==zi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=zi,Ge=n.convert(v.type)),v.format===Js&&Be===s.DEPTH_COMPONENT&&(Be=s.DEPTH_STENCIL,v.type!==ns&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=ns,Ge=n.convert(v.type))),At&&(Ze?t.texStorage2D(s.TEXTURE_2D,1,Be,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,Be,ie.width,ie.height,0,je,Ge,null));else if(v.isDataTexture)if(Pe.length>0&&Xe){Ze&&At&&t.texStorage2D(s.TEXTURE_2D,be,Be,Pe[0].width,Pe[0].height);for(let oe=0,Q=Pe.length;oe<Q;oe++)Ee=Pe[oe],Ze?t.texSubImage2D(s.TEXTURE_2D,oe,0,0,Ee.width,Ee.height,je,Ge,Ee.data):t.texImage2D(s.TEXTURE_2D,oe,Be,Ee.width,Ee.height,0,je,Ge,Ee.data);v.generateMipmaps=!1}else Ze?(At&&t.texStorage2D(s.TEXTURE_2D,be,Be,ie.width,ie.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,ie.width,ie.height,je,Ge,ie.data)):t.texImage2D(s.TEXTURE_2D,0,Be,ie.width,ie.height,0,je,Ge,ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ze&&At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,Be,Pe[0].width,Pe[0].height,ie.depth);for(let oe=0,Q=Pe.length;oe<Q;oe++)Ee=Pe[oe],v.format!==ri?je!==null?Ze?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,Ee.width,Ee.height,ie.depth,je,Ee.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,oe,Be,Ee.width,Ee.height,ie.depth,0,Ee.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?t.texSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,Ee.width,Ee.height,ie.depth,je,Ge,Ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,oe,Be,Ee.width,Ee.height,ie.depth,0,je,Ge,Ee.data)}else{Ze&&At&&t.texStorage2D(s.TEXTURE_2D,be,Be,Pe[0].width,Pe[0].height);for(let oe=0,Q=Pe.length;oe<Q;oe++)Ee=Pe[oe],v.format!==ri?je!==null?Ze?t.compressedTexSubImage2D(s.TEXTURE_2D,oe,0,0,Ee.width,Ee.height,je,Ee.data):t.compressedTexImage2D(s.TEXTURE_2D,oe,Be,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?t.texSubImage2D(s.TEXTURE_2D,oe,0,0,Ee.width,Ee.height,je,Ge,Ee.data):t.texImage2D(s.TEXTURE_2D,oe,Be,Ee.width,Ee.height,0,je,Ge,Ee.data)}else if(v.isDataArrayTexture)Ze?(At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,Be,ie.width,ie.height,ie.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,je,Ge,ie.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Be,ie.width,ie.height,ie.depth,0,je,Ge,ie.data);else if(v.isData3DTexture)Ze?(At&&t.texStorage3D(s.TEXTURE_3D,be,Be,ie.width,ie.height,ie.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,je,Ge,ie.data)):t.texImage3D(s.TEXTURE_3D,0,Be,ie.width,ie.height,ie.depth,0,je,Ge,ie.data);else if(v.isFramebufferTexture){if(At)if(Ze)t.texStorage2D(s.TEXTURE_2D,be,Be,ie.width,ie.height);else{let oe=ie.width,Q=ie.height;for(let Ae=0;Ae<be;Ae++)t.texImage2D(s.TEXTURE_2D,Ae,Be,oe,Q,0,je,Ge,null),oe>>=1,Q>>=1}}else if(Pe.length>0&&Xe){Ze&&At&&t.texStorage2D(s.TEXTURE_2D,be,Be,Pe[0].width,Pe[0].height);for(let oe=0,Q=Pe.length;oe<Q;oe++)Ee=Pe[oe],Ze?t.texSubImage2D(s.TEXTURE_2D,oe,0,0,je,Ge,Ee):t.texImage2D(s.TEXTURE_2D,oe,Be,je,Ge,Ee);v.generateMipmaps=!1}else Ze?(At&&t.texStorage2D(s.TEXTURE_2D,be,Be,ie.width,ie.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,je,Ge,ie)):t.texImage2D(s.TEXTURE_2D,0,Be,je,Ge,ie);m(v,Xe)&&E(se),Ie.__version=re.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function pe(R,v,O){if(v.image.length!==6)return;let se=$(R,v),_=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+O);let re=i.get(_);if(_.version!==re.__version||se===!0){t.activeTexture(s.TEXTURE0+O);let Ie=_e.getPrimaries(_e.workingColorSpace),ue=v.colorSpace===Zt?null:_e.getPrimaries(v.colorSpace),de=v.colorSpace===Zt||Ie===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Se=v.isCompressedTexture||v.image[0].isCompressedTexture,Fe=v.image[0]&&v.image[0].isDataTexture,ie=[];for(let oe=0;oe<6;oe++)!Se&&!Fe?ie[oe]=V(v.image[oe],!1,!0,r.maxCubemapSize):ie[oe]=Fe?v.image[oe].image:v.image[oe],ie[oe]=fe(v,ie[oe]);let Xe=ie[0],je=d(Xe)||o,Ge=n.convert(v.format,v.colorSpace),Be=n.convert(v.type),Ee=I(v.internalFormat,Ge,Be,v.colorSpace),Pe=o&&v.isVideoTexture!==!0,Ze=re.__version===void 0||se===!0,At=w(v,Xe,je);W(s.TEXTURE_CUBE_MAP,v,je);let be;if(Se){Pe&&Ze&&t.texStorage2D(s.TEXTURE_CUBE_MAP,At,Ee,Xe.width,Xe.height);for(let oe=0;oe<6;oe++){be=ie[oe].mipmaps;for(let Q=0;Q<be.length;Q++){let Ae=be[Q];v.format!==ri?Ge!==null?Pe?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Q,0,0,Ae.width,Ae.height,Ge,Ae.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Q,Ee,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Q,0,0,Ae.width,Ae.height,Ge,Be,Ae.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Q,Ee,Ae.width,Ae.height,0,Ge,Be,Ae.data)}}}else{be=v.mipmaps,Pe&&Ze&&(be.length>0&&At++,t.texStorage2D(s.TEXTURE_CUBE_MAP,At,Ee,ie[0].width,ie[0].height));for(let oe=0;oe<6;oe++)if(Fe){Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ie[oe].width,ie[oe].height,Ge,Be,ie[oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ee,ie[oe].width,ie[oe].height,0,Ge,Be,ie[oe].data);for(let Q=0;Q<be.length;Q++){let Ae=be[Q].image[oe].image;Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Q+1,0,0,Ae.width,Ae.height,Ge,Be,Ae.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Q+1,Ee,Ae.width,Ae.height,0,Ge,Be,Ae.data)}}else{Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ge,Be,ie[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ee,Ge,Be,ie[oe]);for(let Q=0;Q<be.length;Q++){let Ae=be[Q];Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Q+1,0,0,Ge,Be,Ae.image[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Q+1,Ee,Ge,Be,Ae.image[oe])}}}m(v,je)&&E(s.TEXTURE_CUBE_MAP),re.__version=_.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function me(R,v,O,se,_,re){let Ie=n.convert(O.format,O.colorSpace),ue=n.convert(O.type),de=I(O.internalFormat,Ie,ue,O.colorSpace);if(!i.get(v).__hasExternalTextures){let Se=Math.max(1,v.width>>re),Fe=Math.max(1,v.height>>re);_===s.TEXTURE_3D||_===s.TEXTURE_2D_ARRAY?t.texImage3D(_,re,de,Se,Fe,v.depth,0,Ie,ue,null):t.texImage2D(_,re,de,Se,Fe,0,Ie,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),ne(v)?A.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,_,i.get(O).__webglTexture,0,X(v)):(_===s.TEXTURE_2D||_>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,_,i.get(O).__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(R,v,O){if(s.bindRenderbuffer(s.RENDERBUFFER,R),v.depthBuffer&&!v.stencilBuffer){let se=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(O||ne(v)){let _=v.depthTexture;_&&_.isDepthTexture&&(_.type===Di?se=s.DEPTH_COMPONENT32F:_.type===zi&&(se=s.DEPTH_COMPONENT24));let re=X(v);ne(v)?A.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,se,v.width,v.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,re,se,v.width,v.height)}else s.renderbufferStorage(s.RENDERBUFFER,se,v.width,v.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,R)}else if(v.depthBuffer&&v.stencilBuffer){let se=X(v);O&&ne(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,s.DEPTH24_STENCIL8,v.width,v.height):ne(v)?A.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,s.DEPTH24_STENCIL8,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,R)}else{let se=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let _=0;_<se.length;_++){let re=se[_],Ie=n.convert(re.format,re.colorSpace),ue=n.convert(re.type),de=I(re.internalFormat,Ie,ue,re.colorSpace),Se=X(v);O&&ne(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se,de,v.width,v.height):ne(v)?A.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se,de,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,de,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Me(R,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),J(v.depthTexture,0);let O=i.get(v.depthTexture).__webglTexture,se=X(v);if(v.depthTexture.format===as)ne(v)?A.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,O,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,O,0);else if(v.depthTexture.format===Js)ne(v)?A.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,O,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,O,0);else throw new Error("Unknown depthTexture format")}function Ce(R){let v=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Me(v.__webglFramebuffer,R)}else if(O){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]=s.createRenderbuffer(),Qe(v.__webglDepthbuffer[se],R,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=s.createRenderbuffer(),Qe(v.__webglDepthbuffer,R,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Z(R,v,O){let se=i.get(R);v!==void 0&&me(se.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Ce(R)}function U(R){let v=R.texture,O=i.get(R),se=i.get(v);R.addEventListener("dispose",Y),R.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=v.version,a.memory.textures++);let _=R.isWebGLCubeRenderTarget===!0,re=R.isWebGLMultipleRenderTargets===!0,Ie=d(R)||o;if(_){O.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(o&&v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[ue]=[];for(let de=0;de<v.mipmaps.length;de++)O.__webglFramebuffer[ue][de]=s.createFramebuffer()}else O.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(o&&v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let ue=0;ue<v.mipmaps.length;ue++)O.__webglFramebuffer[ue]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(re)if(r.drawBuffers){let ue=R.texture;for(let de=0,Se=ue.length;de<Se;de++){let Fe=i.get(ue[de]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&ne(R)===!1){let ue=re?v:[v];O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let de=0;de<ue.length;de++){let Se=ue[de];O.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[de]);let Fe=n.convert(Se.format,Se.colorSpace),ie=n.convert(Se.type),Xe=I(Se.internalFormat,Fe,ie,Se.colorSpace,R.isXRRenderTarget===!0),je=X(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,je,Xe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,O.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),Qe(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),W(s.TEXTURE_CUBE_MAP,v,Ie);for(let ue=0;ue<6;ue++)if(o&&v.mipmaps&&v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)me(O.__webglFramebuffer[ue][de],R,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,de);else me(O.__webglFramebuffer[ue],R,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(v,Ie)&&E(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){let ue=R.texture;for(let de=0,Se=ue.length;de<Se;de++){let Fe=ue[de],ie=i.get(Fe);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture),W(s.TEXTURE_2D,Fe,Ie),me(O.__webglFramebuffer,R,Fe,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,0),m(Fe,Ie)&&E(s.TEXTURE_2D)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?ue=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ue,se.__webglTexture),W(ue,v,Ie),o&&v.mipmaps&&v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)me(O.__webglFramebuffer[de],R,v,s.COLOR_ATTACHMENT0,ue,de);else me(O.__webglFramebuffer,R,v,s.COLOR_ATTACHMENT0,ue,0);m(v,Ie)&&E(ue),t.unbindTexture()}R.depthBuffer&&Ce(R)}function ae(R){let v=d(R)||o,O=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let se=0,_=O.length;se<_;se++){let re=O[se];if(m(re,v)){let Ie=R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ue=i.get(re).__webglTexture;t.bindTexture(Ie,ue),E(Ie),t.unbindTexture()}}}function te(R){if(o&&R.samples>0&&ne(R)===!1){let v=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],O=R.width,se=R.height,_=s.COLOR_BUFFER_BIT,re=[],Ie=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=i.get(R),de=R.isWebGLMultipleRenderTargets===!0;if(de)for(let Se=0;Se<v.length;Se++)t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Se=0;Se<v.length;Se++){re.push(s.COLOR_ATTACHMENT0+Se),R.depthBuffer&&re.push(Ie);let Fe=ue.__ignoreDepthValues!==void 0?ue.__ignoreDepthValues:!1;if(Fe===!1&&(R.depthBuffer&&(_|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&(_|=s.STENCIL_BUFFER_BIT)),de&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ue.__webglColorRenderbuffer[Se]),Fe===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Ie]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Ie])),de){let ie=i.get(v[Se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,O,se,0,0,O,se,_,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,re)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let Se=0;Se<v.length;Se++){t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,ue.__webglColorRenderbuffer[Se]);let Fe=i.get(v[Se]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,Fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}}function X(R){return Math.min(r.maxSamples,R.samples)}function ne(R){let v=i.get(R);return o&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ve(R){let v=a.render.frame;l.get(R)!==v&&(l.set(R,v),R.update())}function fe(R,v){let O=R.colorSpace,se=R.format,_=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===eo||O!==Si&&O!==Zt&&(_e.getTransfer(O)===rt?o===!1?e.has("EXT_sRGB")===!0&&se===ri?(R.format=eo,R.minFilter=lt,R.generateMipmaps=!1):v=yn.sRGBToLinear(v):(se!==ri||_!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.setTexture2D=J,this.setTexture2DArray=j,this.setTexture3D=P,this.setTextureCube=b,this.rebindTextures=Z,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ne}function pE(s,e,t){let i=t.isWebGL2;function r(n,a=Zt){let o,A=_e.getTransfer(a);if(n===qi)return s.UNSIGNED_BYTE;if(n===tc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return s.BYTE;if(n===Lh)return s.SHORT;if(n===Ho)return s.UNSIGNED_SHORT;if(n===ec)return s.INT;if(n===zi)return s.UNSIGNED_INT;if(n===Di)return s.FLOAT;if(n===pr)return i?s.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(n===Nh)return s.ALPHA;if(n===ri)return s.RGBA;if(n===Hh)return s.LUMINANCE;if(n===Zh)return s.LUMINANCE_ALPHA;if(n===as)return s.DEPTH_COMPONENT;if(n===Js)return s.DEPTH_STENCIL;if(n===eo)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(n===Xh)return s.RED;if(n===sc)return s.RED_INTEGER;if(n===_h)return s.RG;if(n===rc)return s.RG_INTEGER;if(n===nc)return s.RGBA_INTEGER;if(n===da||n===fa||n===Ea||n===Va)if(A===rt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===da)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===da)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===MA||n===SA||n===RA||n===wA)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===MA)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===SA)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===RA)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wA)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===yA||n===YA)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===yA)return A===rt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===YA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===UA||n===QA||n===GA||n===FA||n===KA||n===zA||n===DA||n===PA||n===OA||n===qA||n===TA||n===bA||n===WA||n===kA)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===UA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===QA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===GA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===FA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===KA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===DA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===PA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===OA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===TA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===WA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kA)return A===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===jA||n===JA)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===ma)return A===rt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jA)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===JA)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$h||n===LA||n===NA||n===HA)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===ma)return o.COMPRESSED_RED_RGTC1_EXT;if(n===LA)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===NA)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===HA)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i?s.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[n]!==void 0?s[n]:null}return{convert:r}}var po=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},He=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dE={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,a=null,o=this._targetRay,A=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let V of e.hand.values()){let d=t.getJointPose(V,i),p=this._getHandJoint(c,V);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=l.position.distanceTo(h.position),g=.02,f=.005;c.inputState.pinching&&u>g+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(A.matrix.fromArray(n.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,n.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(n.linearVelocity)):A.hasLinearVelocity=!1,n.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(n.angularVelocity)):A.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dE)))}return o!==null&&(o.visible=r!==null),A!==null&&(A.visible=n!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new He;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},fo=class extends bi{constructor(e,t){super();let i=this,r=null,n=1,a=null,o="local-floor",A=1,c=null,l=null,h=null,u=null,g=null,f=null,V=t.getContextAttributes(),d=null,p=null,m=[],E=[],I=new ee,w=null,M=new Qt;M.layers.enable(1),M.viewport=new Et;let B=new Qt;B.layers.enable(2),B.viewport=new Et;let Y=[M,B],C=new po;C.layers.enable(1),C.layers.enable(2);let x=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=m[W];return $===void 0&&($=new cr,m[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=m[W];return $===void 0&&($=new cr,m[W]=$),$.getGripSpace()},this.getHand=function(W){let $=m[W];return $===void 0&&($=new cr,m[W]=$),$.getHandSpace()};function K(W){let $=E.indexOf(W.inputSource);if($===-1)return;let Ve=m[$];Ve!==void 0&&(Ve.update(W.inputSource,W.frame,c||a),Ve.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",G);for(let W=0;W<m.length;W++){let $=E[W];$!==null&&(E[W]=null,m[W].disconnect($))}x=null,F=null,e.setRenderTarget(d),g=null,u=null,h=null,r=null,p=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){n=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return h},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",N),r.addEventListener("inputsourceschange",G),V.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(I),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:r.renderState.layers===void 0?V.antialias:!0,alpha:!0,depth:V.depth,stencil:V.stencil,framebufferScaleFactor:n};g=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),p=new Ri(g.framebufferWidth,g.framebufferHeight,{format:ri,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:V.stencil})}else{let $=null,Ve=null,pe=null;V.depth&&(pe=V.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=V.stencil?Js:as,Ve=V.stencil?ns:zi);let me={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:n};h=new XRWebGLBinding(r,t),u=h.createProjectionLayer(me),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new Ri(u.textureWidth,u.textureHeight,{format:ri,type:qi,depthTexture:new zn(u.textureWidth,u.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:V.stencil,colorSpace:e.outputColorSpace,samples:V.antialias?4:0});let Qe=e.properties.get(p);Qe.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(A),c=null,a=await r.requestReferenceSpace(o),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function G(W){for(let $=0;$<W.removed.length;$++){let Ve=W.removed[$],pe=E.indexOf(Ve);pe>=0&&(E[pe]=null,m[pe].disconnect(Ve))}for(let $=0;$<W.added.length;$++){let Ve=W.added[$],pe=E.indexOf(Ve);if(pe===-1){for(let Qe=0;Qe<m.length;Qe++)if(Qe>=E.length){E.push(Ve),pe=Qe;break}else if(E[Qe]===null){E[Qe]=Ve,pe=Qe;break}if(pe===-1)break}let me=m[pe];me&&me.connect(Ve)}}let D=new y,J=new y;function j(W,$,Ve){D.setFromMatrixPosition($.matrixWorld),J.setFromMatrixPosition(Ve.matrixWorld);let pe=D.distanceTo(J),me=$.projectionMatrix.elements,Qe=Ve.projectionMatrix.elements,Me=me[14]/(me[10]-1),Ce=me[14]/(me[10]+1),Z=(me[9]+1)/me[5],U=(me[9]-1)/me[5],ae=(me[8]-1)/me[0],te=(Qe[8]+1)/Qe[0],X=Me*ae,ne=Me*te,ve=pe/(-ae+te),fe=ve*-ae;$.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(fe),W.translateZ(ve),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let R=Me+ve,v=Ce+ve,O=X-fe,se=ne+(pe-fe),_=Z*Ce/v*R,re=U*Ce/v*R;W.projectionMatrix.makePerspective(O,se,_,re,R,v),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function P(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;C.near=B.near=M.near=W.near,C.far=B.far=M.far=W.far,(x!==C.near||F!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),x=C.near,F=C.far);let $=W.parent,Ve=C.cameras;P(C,$);for(let pe=0;pe<Ve.length;pe++)P(Ve[pe],$);Ve.length===2?j(C,M,B):C.projectionMatrix.copy(M.projectionMatrix),b(W,C,$)};function b(W,$,Ve){Ve===null?W.matrix.copy($.matrixWorld):(W.matrix.copy(Ve.matrixWorld),W.matrix.invert(),W.matrix.multiply($.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=dr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&g===null))return A},this.setFoveation=function(W){A=W,u!==null&&(u.fixedFoveation=W),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=W)};let L=null;function H(W,$){if(l=$.getViewerPose(c||a),f=$,l!==null){let Ve=l.views;g!==null&&(e.setRenderTargetFramebuffer(p,g.framebuffer),e.setRenderTarget(p));let pe=!1;Ve.length!==C.cameras.length&&(C.cameras.length=0,pe=!0);for(let me=0;me<Ve.length;me++){let Qe=Ve[me],Me=null;if(g!==null)Me=g.getViewport(Qe);else{let Z=h.getViewSubImage(u,Qe);Me=Z.viewport,me===0&&(e.setRenderTargetTextures(p,Z.colorTexture,u.ignoreDepthValues?void 0:Z.depthStencilTexture),e.setRenderTarget(p))}let Ce=Y[me];Ce===void 0&&(Ce=new Qt,Ce.layers.enable(me),Ce.viewport=new Et,Y[me]=Ce),Ce.matrix.fromArray(Qe.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Qe.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Me.x,Me.y,Me.width,Me.height),me===0&&(C.matrix.copy(Ce.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),pe===!0&&C.cameras.push(Ce)}}for(let Ve=0;Ve<m.length;Ve++){let pe=E[Ve],me=m[Ve];pe!==null&&me!==void 0&&me.update(pe,$,c||a)}L&&L(W,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),f=null}let he=new pc;he.setAnimationLoop(H),this.setAnimationLoop=function(W){L=W},this.dispose=function(){}}};function fE(s,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,gc(s)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function r(d,p,m,E,I){p.isMeshBasicMaterial||p.isMeshLambertMaterial?n(d,p):p.isMeshToonMaterial?(n(d,p),h(d,p)):p.isMeshPhongMaterial?(n(d,p),l(d,p)):p.isMeshStandardMaterial?(n(d,p),u(d,p),p.isMeshPhysicalMaterial&&g(d,p,I)):p.isMeshMatcapMaterial?(n(d,p),f(d,p)):p.isMeshDepthMaterial?n(d,p):p.isMeshDistanceMaterial?(n(d,p),V(d,p)):p.isMeshNormalMaterial?n(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?A(d,p,m,E):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===qt&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===qt&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let m=e.get(p).envMap;if(m&&(d.envMap.value=m,d.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap){d.lightMap.value=p.lightMap;let E=s._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=p.lightMapIntensity*E,t(p.lightMap,d.lightMapTransform)}p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function A(d,p,m,E){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*m,d.scale.value=E*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function l(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function h(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),e.get(p).envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function g(d,p,m){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&d.clearcoatNormalScale.value.negate())),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=m.texture,d.transmissionSamplerSize.value.set(m.width,m.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function f(d,p){p.matcap&&(d.matcap.value=p.matcap)}function V(d,p){let m=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(m.matrixWorld),d.nearDistance.value=m.shadow.camera.near,d.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function EE(s,e,t,i){let r={},n={},a=[],o=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function A(m,E){let I=E.program;i.uniformBlockBinding(m,I)}function c(m,E){let I=r[m.id];I===void 0&&(f(m),I=l(m),r[m.id]=I,m.addEventListener("dispose",d));let w=E.program;i.updateUBOMapping(m,w);let M=e.render.frame;n[m.id]!==M&&(u(m),n[m.id]=M)}function l(m){let E=h();m.__bindingPointIndex=E;let I=s.createBuffer(),w=m.__size,M=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,w,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,E,I),I}function h(){for(let m=0;m<o;m++)if(a.indexOf(m)===-1)return a.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(m){let E=r[m.id],I=m.uniforms,w=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let M=0,B=I.length;M<B;M++){let Y=Array.isArray(I[M])?I[M]:[I[M]];for(let C=0,x=Y.length;C<x;C++){let F=Y[C];if(g(F,M,C,w)===!0){let K=F.__offset,N=Array.isArray(F.value)?F.value:[F.value],G=0;for(let D=0;D<N.length;D++){let J=N[D],j=V(J);typeof J=="number"||typeof J=="boolean"?(F.__data[0]=J,s.bufferSubData(s.UNIFORM_BUFFER,K+G,F.__data)):J.isMatrix3?(F.__data[0]=J.elements[0],F.__data[1]=J.elements[1],F.__data[2]=J.elements[2],F.__data[3]=0,F.__data[4]=J.elements[3],F.__data[5]=J.elements[4],F.__data[6]=J.elements[5],F.__data[7]=0,F.__data[8]=J.elements[6],F.__data[9]=J.elements[7],F.__data[10]=J.elements[8],F.__data[11]=0):(J.toArray(F.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,K,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(m,E,I,w){let M=m.value,B=E+"_"+I;if(w[B]===void 0)return typeof M=="number"||typeof M=="boolean"?w[B]=M:w[B]=M.clone(),!0;{let Y=w[B];if(typeof M=="number"||typeof M=="boolean"){if(Y!==M)return w[B]=M,!0}else if(Y.equals(M)===!1)return Y.copy(M),!0}return!1}function f(m){let E=m.uniforms,I=0,w=16;for(let B=0,Y=E.length;B<Y;B++){let C=Array.isArray(E[B])?E[B]:[E[B]];for(let x=0,F=C.length;x<F;x++){let K=C[x],N=Array.isArray(K.value)?K.value:[K.value];for(let G=0,D=N.length;G<D;G++){let J=N[G],j=V(J),P=I%w;P!==0&&w-P<j.boundary&&(I+=w-P),K.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=I,I+=j.storage}}}let M=I%w;return M>0&&(I+=w-M),m.__size=I,m.__cache={},this}function V(m){let E={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(E.boundary=4,E.storage=4):m.isVector2?(E.boundary=8,E.storage=8):m.isVector3||m.isColor?(E.boundary=16,E.storage=12):m.isVector4?(E.boundary=16,E.storage=16):m.isMatrix3?(E.boundary=48,E.storage=48):m.isMatrix4?(E.boundary=64,E.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),E}function d(m){let E=m.target;E.removeEventListener("dispose",d);let I=a.indexOf(E.__bindingPointIndex);a.splice(I,1),s.deleteBuffer(r[E.id]),delete r[E.id],delete n[E.id]}function p(){for(let m in r)s.deleteBuffer(r[m]);a=[],r={},n={}}return{bind:A,update:c,dispose:p}}var mr=class{constructor(e={}){let{canvas:t=Bu(),context:i=null,depth:r=!0,stencil:n=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let g=new Uint32Array(4),f=new Int32Array(4),V=null,d=null,p=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=st,this._useLegacyLights=!1,this.toneMapping=Oi,this.toneMappingExposure=1;let E=this,I=!1,w=0,M=0,B=null,Y=-1,C=null,x=new Et,F=new Et,K=null,N=new ye(0),G=0,D=t.width,J=t.height,j=1,P=null,b=null,L=new Et(0,0,D,J),H=new Et(0,0,D,J),he=!1,W=new Ns,$=!1,Ve=!1,pe=null,me=new ze,Qe=new ee,Me=new y,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Z(){return B===null?j:1}let U=i;function ae(S,z){for(let T=0;T<S.length;T++){let k=S[T],q=t.getContext(k,z);if(q!==null)return q}return null}try{let S={alpha:!0,depth:r,stencil:n,antialias:o,premultipliedAlpha:A,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",Q,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),U===null){let z=["webgl2","webgl","experimental-webgl"];if(E.isWebGL1Renderer===!0&&z.shift(),U=ae(z,S),U===null)throw ae(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let te,X,ne,ve,fe,R,v,O,se,_,re,Ie,ue,de,Se,Fe,ie,Xe,je,Ge,Be,Ee,Pe,Ze;function At(){te=new Kd(U),X=new yd(U,te,e),te.init(X),Ee=new pE(U,te,X),ne=new uE(U,te,X),ve=new Pd(U),fe=new eE,R=new gE(U,te,ne,fe,X,Ee,ve),v=new Ud(E),O=new Fd(E),se=new Ju(U,X),Pe=new Rd(U,te,se,X),_=new zd(U,se,ve,Pe),re=new bd(U,_,se,ve),je=new Td(U,X,R),Fe=new Yd(fe),Ie=new $f(E,v,O,te,X,Pe,Fe),ue=new fE(E,fe),de=new iE,Se=new AE(te,X),Xe=new Sd(E,v,O,ne,re,u,A),ie=new hE(E,re,X),Ze=new EE(U,ve,X,ne),Ge=new wd(U,te,ve,X),Be=new Dd(U,te,ve,X),ve.programs=Ie.programs,E.capabilities=X,E.extensions=te,E.properties=fe,E.renderLists=de,E.shadowMap=ie,E.state=ne,E.info=ve}At();let be=new fo(E,U);this.xr=be,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=te.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=te.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(S){S!==void 0&&(j=S,this.setSize(D,J,!1))},this.getSize=function(S){return S.set(D,J)},this.setSize=function(S,z,T=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=S,J=z,t.width=Math.floor(S*j),t.height=Math.floor(z*j),T===!0&&(t.style.width=S+"px",t.style.height=z+"px"),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(D*j,J*j).floor()},this.setDrawingBufferSize=function(S,z,T){D=S,J=z,j=T,t.width=Math.floor(S*T),t.height=Math.floor(z*T),this.setViewport(0,0,S,z)},this.getCurrentViewport=function(S){return S.copy(x)},this.getViewport=function(S){return S.copy(L)},this.setViewport=function(S,z,T,k){S.isVector4?L.set(S.x,S.y,S.z,S.w):L.set(S,z,T,k),ne.viewport(x.copy(L).multiplyScalar(j).floor())},this.getScissor=function(S){return S.copy(H)},this.setScissor=function(S,z,T,k){S.isVector4?H.set(S.x,S.y,S.z,S.w):H.set(S,z,T,k),ne.scissor(F.copy(H).multiplyScalar(j).floor())},this.getScissorTest=function(){return he},this.setScissorTest=function(S){ne.setScissorTest(he=S)},this.setOpaqueSort=function(S){P=S},this.setTransparentSort=function(S){b=S},this.getClearColor=function(S){return S.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(S=!0,z=!0,T=!0){let k=0;if(S){let q=!1;if(B!==null){let ce=B.texture.format;q=ce===nc||ce===rc||ce===sc}if(q){let ce=B.texture.type,xe=ce===qi||ce===zi||ce===Ho||ce===ns||ce===tc||ce===ic,we=Xe.getClearColor(),Ye=Xe.getClearAlpha(),Le=we.r,qe=we.g,Te=we.b;xe?(g[0]=Le,g[1]=qe,g[2]=Te,g[3]=Ye,U.clearBufferuiv(U.COLOR,0,g)):(f[0]=Le,f[1]=qe,f[2]=Te,f[3]=Ye,U.clearBufferiv(U.COLOR,0,f))}else k|=U.COLOR_BUFFER_BIT}z&&(k|=U.DEPTH_BUFFER_BIT),T&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",Q,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),de.dispose(),Se.dispose(),fe.dispose(),v.dispose(),O.dispose(),re.dispose(),Pe.dispose(),Ze.dispose(),Ie.dispose(),be.dispose(),be.removeEventListener("sessionstart",Jt),be.removeEventListener("sessionend",it),pe&&(pe.dispose(),pe=null),Gt.stop()};function oe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Q(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let S=ve.autoReset,z=ie.enabled,T=ie.autoUpdate,k=ie.needsUpdate,q=ie.type;At(),ve.autoReset=S,ie.enabled=z,ie.autoUpdate=T,ie.needsUpdate=k,ie.type=q}function Ae(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ge(S){let z=S.target;z.removeEventListener("dispose",ge),Ke(z)}function Ke(S){Re(S),fe.remove(S)}function Re(S){let z=fe.get(S).programs;z!==void 0&&(z.forEach(function(T){Ie.releaseProgram(T)}),S.isShaderMaterial&&Ie.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,T,k,q,ce){z===null&&(z=Ce);let xe=q.isMesh&&q.matrixWorld.determinant()<0,we=$c(S,z,T,k,q);ne.setMaterial(k,xe);let Ye=T.index,Le=1;if(k.wireframe===!0){if(Ye=_.getWireframeAttribute(T),Ye===void 0)return;Le=2}let qe=T.drawRange,Te=T.attributes.position,wt=qe.start*Le,Vt=(qe.start+qe.count)*Le;ce!==null&&(wt=Math.max(wt,ce.start*Le),Vt=Math.min(Vt,(ce.start+ce.count)*Le)),Ye!==null?(wt=Math.max(wt,0),Vt=Math.min(Vt,Ye.count)):Te!=null&&(wt=Math.max(wt,0),Vt=Math.min(Vt,Te.count));let Lt=Vt-wt;if(Lt<0||Lt===1/0)return;Pe.setup(q,k,we,T,Ye);let fi,ut=Ge;if(Ye!==null&&(fi=se.get(Ye),ut=Be,ut.setIndex(fi)),q.isMesh)k.wireframe===!0?(ne.setLineWidth(k.wireframeLinewidth*Z()),ut.setMode(U.LINES)):ut.setMode(U.TRIANGLES);else if(q.isLine){let We=k.linewidth;We===void 0&&(We=1),ne.setLineWidth(We*Z()),q.isLineSegments?ut.setMode(U.LINES):q.isLineLoop?ut.setMode(U.LINE_LOOP):ut.setMode(U.LINE_STRIP)}else q.isPoints?ut.setMode(U.POINTS):q.isSprite&&ut.setMode(U.TRIANGLES);if(q.isBatchedMesh)ut.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)ut.renderInstances(wt,Lt,q.count);else if(T.isInstancedBufferGeometry){let We=T._maxInstanceCount!==void 0?T._maxInstanceCount:1/0,ra=Math.min(T.instanceCount,We);ut.renderInstances(wt,Lt,ra)}else ut.render(wt,Lt)};function et(S,z,T){S.transparent===!0&&S.side===It&&S.forceSinglePass===!1?(S.side=qt,S.needsUpdate=!0,Tr(S,z,T),S.side=pi,S.needsUpdate=!0,Tr(S,z,T),S.side=It):Tr(S,z,T)}this.compile=function(S,z,T=null){T===null&&(T=S),d=Se.get(T),d.init(),m.push(d),T.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),S!==T&&S.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights(E._useLegacyLights);let k=new Set;return S.traverse(function(q){let ce=q.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){let we=ce[xe];et(we,T,q),k.add(we)}else et(ce,T,q),k.add(ce)}),m.pop(),d=null,k},this.compileAsync=function(S,z,T=null){let k=this.compile(S,z,T);return new Promise(q=>{function ce(){if(k.forEach(function(xe){fe.get(xe).currentProgram.isReady()&&k.delete(xe)}),k.size===0){q(S);return}setTimeout(ce,10)}te.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let tt=null;function pt(S){tt&&tt(S)}function Jt(){Gt.stop()}function it(){Gt.start()}let Gt=new pc;Gt.setAnimationLoop(pt),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(S){tt=S,be.setAnimationLoop(S),S===null?Gt.stop():Gt.start()},be.addEventListener("sessionstart",Jt),be.addEventListener("sessionend",it),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(z),z=be.getCamera()),S.isScene===!0&&S.onBeforeRender(E,S,z,B),d=Se.get(S,m.length),d.init(),m.push(d),me.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),W.setFromProjectionMatrix(me),Ve=this.localClippingEnabled,$=Fe.init(this.clippingPlanes,Ve),V=de.get(S,p.length),V.init(),p.push(V),ui(S,z,0,E.sortObjects),V.finish(),E.sortObjects===!0&&V.sort(P,b),this.info.render.frame++,$===!0&&Fe.beginShadows();let T=d.state.shadowsArray;if(ie.render(T,S,z),$===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Xe.render(V,S),d.setupLights(E._useLegacyLights),z.isArrayCamera){let k=z.cameras;for(let q=0,ce=k.length;q<ce;q++){let xe=k[q];AA(V,S,xe,xe.viewport)}}else AA(V,S,z);B!==null&&(R.updateMultisampleRenderTarget(B),R.updateRenderTargetMipmap(B)),S.isScene===!0&&S.onAfterRender(E,S,z),Pe.resetDefaultState(),Y=-1,C=null,m.pop(),m.length>0?d=m[m.length-1]:d=null,p.pop(),p.length>0?V=p[p.length-1]:V=null};function ui(S,z,T,k){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)T=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||W.intersectsSprite(S)){k&&Me.setFromMatrixPosition(S.matrixWorld).applyMatrix4(me);let ce=re.update(S),xe=S.material;xe.visible&&V.push(S,ce,xe,T,Me.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||W.intersectsObject(S))){let ce=re.update(S),xe=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Me.copy(S.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Me.copy(ce.boundingSphere.center)),Me.applyMatrix4(S.matrixWorld).applyMatrix4(me)),Array.isArray(xe)){let we=ce.groups;for(let Ye=0,Le=we.length;Ye<Le;Ye++){let qe=we[Ye],Te=xe[qe.materialIndex];Te&&Te.visible&&V.push(S,ce,Te,T,Me.z,qe)}}else xe.visible&&V.push(S,ce,xe,T,Me.z,null)}}let q=S.children;for(let ce=0,xe=q.length;ce<xe;ce++)ui(q[ce],z,T,k)}function AA(S,z,T,k){let q=S.opaque,ce=S.transmissive,xe=S.transparent;d.setupLightsView(T),$===!0&&Fe.setGlobalState(E.clippingPlanes,T),ce.length>0&&_c(q,ce,z,T),k&&ne.viewport(x.copy(k)),q.length>0&&qr(q,z,T),ce.length>0&&qr(ce,z,T),xe.length>0&&qr(xe,z,T),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function _c(S,z,T,k){if((T.isScene===!0?T.overrideMaterial:null)!==null)return;let q=X.isWebGL2;pe===null&&(pe=new Ri(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")?pr:qi,minFilter:As,samples:q?4:0})),E.getDrawingBufferSize(Qe),q?pe.setSize(Qe.x,Qe.y):pe.setSize(wn(Qe.x),wn(Qe.y));let ce=E.getRenderTarget();E.setRenderTarget(pe),E.getClearColor(N),G=E.getClearAlpha(),G<1&&E.setClearColor(16777215,.5),E.clear();let xe=E.toneMapping;E.toneMapping=Oi,qr(S,T,k),R.updateMultisampleRenderTarget(pe),R.updateRenderTargetMipmap(pe);let we=!1;for(let Ye=0,Le=z.length;Ye<Le;Ye++){let qe=z[Ye],Te=qe.object,wt=qe.geometry,Vt=qe.material,Lt=qe.group;if(Vt.side===It&&Te.layers.test(k.layers)){let fi=Vt.side;Vt.side=qt,Vt.needsUpdate=!0,lA(Te,T,k,wt,Vt,Lt),Vt.side=fi,Vt.needsUpdate=!0,we=!0}}we===!0&&(R.updateMultisampleRenderTarget(pe),R.updateRenderTargetMipmap(pe)),E.setRenderTarget(ce),E.setClearColor(N,G),E.toneMapping=xe}function qr(S,z,T){let k=z.isScene===!0?z.overrideMaterial:null;for(let q=0,ce=S.length;q<ce;q++){let xe=S[q],we=xe.object,Ye=xe.geometry,Le=k===null?xe.material:k,qe=xe.group;we.layers.test(T.layers)&&lA(we,z,T,Ye,Le,qe)}}function lA(S,z,T,k,q,ce){S.onBeforeRender(E,z,T,k,q,ce),S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(E,z,T,k,S,ce),q.transparent===!0&&q.side===It&&q.forceSinglePass===!1?(q.side=qt,q.needsUpdate=!0,E.renderBufferDirect(T,z,k,q,S,ce),q.side=pi,q.needsUpdate=!0,E.renderBufferDirect(T,z,k,q,S,ce),q.side=It):E.renderBufferDirect(T,z,k,q,S,ce),S.onAfterRender(E,z,T,k,q,ce)}function Tr(S,z,T){z.isScene!==!0&&(z=Ce);let k=fe.get(S),q=d.state.lights,ce=d.state.shadowsArray,xe=q.state.version,we=Ie.getParameters(S,q.state,ce,z,T),Ye=Ie.getProgramCacheKey(we),Le=k.programs;k.environment=S.isMeshStandardMaterial?z.environment:null,k.fog=z.fog,k.envMap=(S.isMeshStandardMaterial?O:v).get(S.envMap||k.environment),Le===void 0&&(S.addEventListener("dispose",ge),Le=new Map,k.programs=Le);let qe=Le.get(Ye);if(qe!==void 0){if(k.currentProgram===qe&&k.lightsStateVersion===xe)return hA(S,we),qe}else we.uniforms=Ie.getUniforms(S),S.onBuild(T,we,E),S.onBeforeCompile(we,E),qe=Ie.acquireProgram(we,Ye),Le.set(Ye,qe),k.uniforms=we.uniforms;let Te=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Te.clippingPlanes=Fe.uniform),hA(S,we),k.needsLights=th(S),k.lightsStateVersion=xe,k.needsLights&&(Te.ambientLightColor.value=q.state.ambient,Te.lightProbe.value=q.state.probe,Te.directionalLights.value=q.state.directional,Te.directionalLightShadows.value=q.state.directionalShadow,Te.spotLights.value=q.state.spot,Te.spotLightShadows.value=q.state.spotShadow,Te.rectAreaLights.value=q.state.rectArea,Te.ltc_1.value=q.state.rectAreaLTC1,Te.ltc_2.value=q.state.rectAreaLTC2,Te.pointLights.value=q.state.point,Te.pointLightShadows.value=q.state.pointShadow,Te.hemisphereLights.value=q.state.hemi,Te.directionalShadowMap.value=q.state.directionalShadowMap,Te.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Te.spotShadowMap.value=q.state.spotShadowMap,Te.spotLightMatrix.value=q.state.spotLightMatrix,Te.spotLightMap.value=q.state.spotLightMap,Te.pointShadowMap.value=q.state.pointShadowMap,Te.pointShadowMatrix.value=q.state.pointShadowMatrix),k.currentProgram=qe,k.uniformsList=null,qe}function cA(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=Ws.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function hA(S,z){let T=fe.get(S);T.outputColorSpace=z.outputColorSpace,T.batching=z.batching,T.instancing=z.instancing,T.instancingColor=z.instancingColor,T.skinning=z.skinning,T.morphTargets=z.morphTargets,T.morphNormals=z.morphNormals,T.morphColors=z.morphColors,T.morphTargetsCount=z.morphTargetsCount,T.numClippingPlanes=z.numClippingPlanes,T.numIntersection=z.numClipIntersection,T.vertexAlphas=z.vertexAlphas,T.vertexTangents=z.vertexTangents,T.toneMapping=z.toneMapping}function $c(S,z,T,k,q){z.isScene!==!0&&(z=Ce),R.resetTextureUnits();let ce=z.fog,xe=k.isMeshStandardMaterial?z.environment:null,we=B===null?E.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Si,Ye=(k.isMeshStandardMaterial?O:v).get(k.envMap||xe),Le=k.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,qe=!!T.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Te=!!T.morphAttributes.position,wt=!!T.morphAttributes.normal,Vt=!!T.morphAttributes.color,Lt=Oi;k.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Lt=E.toneMapping);let fi=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,ut=fi!==void 0?fi.length:0,We=fe.get(k),ra=d.state.lights;if($===!0&&(Ve===!0||S!==C)){let Nt=S===C&&k.id===Y;Fe.setState(k,S,Nt)}let na=!1;k.version===We.__version?(We.needsLights&&We.lightsStateVersion!==ra.state.version||We.outputColorSpace!==we||q.isBatchedMesh&&We.batching===!1||!q.isBatchedMesh&&We.batching===!0||q.isInstancedMesh&&We.instancing===!1||!q.isInstancedMesh&&We.instancing===!0||q.isSkinnedMesh&&We.skinning===!1||!q.isSkinnedMesh&&We.skinning===!0||q.isInstancedMesh&&We.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&We.instancingColor===!1&&q.instanceColor!==null||We.envMap!==Ye||k.fog===!0&&We.fog!==ce||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Fe.numPlanes||We.numIntersection!==Fe.numIntersection)||We.vertexAlphas!==Le||We.vertexTangents!==qe||We.morphTargets!==Te||We.morphNormals!==wt||We.morphColors!==Vt||We.toneMapping!==Lt||X.isWebGL2===!0&&We.morphTargetsCount!==ut)&&(na=!0):(na=!0,We.__version=k.version);let Li=We.currentProgram;na===!0&&(Li=Tr(k,z,q));let uA=!1,tr=!1,aa=!1,yt=Li.getUniforms(),Ni=We.uniforms;if(ne.useProgram(Li.program)&&(uA=!0,tr=!0,aa=!0),k.id!==Y&&(Y=k.id,tr=!0),uA||C!==S){yt.setValue(U,"projectionMatrix",S.projectionMatrix),yt.setValue(U,"viewMatrix",S.matrixWorldInverse);let Nt=yt.map.cameraPosition;Nt!==void 0&&Nt.setValue(U,Me.setFromMatrixPosition(S.matrixWorld)),X.logarithmicDepthBuffer&&yt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&yt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),C!==S&&(C=S,tr=!0,aa=!0)}if(q.isSkinnedMesh){yt.setOptional(U,q,"bindMatrix"),yt.setOptional(U,q,"bindMatrixInverse");let Nt=q.skeleton;Nt&&(X.floatVertexTextures?(Nt.boneTexture===null&&Nt.computeBoneTexture(),yt.setValue(U,"boneTexture",Nt.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(yt.setOptional(U,q,"batchingTexture"),yt.setValue(U,"batchingTexture",q._matricesTexture,R));let oa=T.morphAttributes;if((oa.position!==void 0||oa.normal!==void 0||oa.color!==void 0&&X.isWebGL2===!0)&&je.update(q,T,Li),(tr||We.receiveShadow!==q.receiveShadow)&&(We.receiveShadow=q.receiveShadow,yt.setValue(U,"receiveShadow",q.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Ni.envMap.value=Ye,Ni.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),tr&&(yt.setValue(U,"toneMappingExposure",E.toneMappingExposure),We.needsLights&&eh(Ni,aa),ce&&k.fog===!0&&ue.refreshFogUniforms(Ni,ce),ue.refreshMaterialUniforms(Ni,k,j,J,pe),Ws.upload(U,cA(We),Ni,R)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ws.upload(U,cA(We),Ni,R),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&yt.setValue(U,"center",q.center),yt.setValue(U,"modelViewMatrix",q.modelViewMatrix),yt.setValue(U,"normalMatrix",q.normalMatrix),yt.setValue(U,"modelMatrix",q.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Nt=k.uniformsGroups;for(let Aa=0,ih=Nt.length;Aa<ih;Aa++)if(X.isWebGL2){let gA=Nt[Aa];Ze.update(gA,Li),Ze.bind(gA,Li)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Li}function eh(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function th(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(S,z,T){fe.get(S.texture).__webglTexture=z,fe.get(S.depthTexture).__webglTexture=T;let k=fe.get(S);k.__hasExternalTextures=!0,k.__hasExternalTextures&&(k.__autoAllocateDepthBuffer=T===void 0,k.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,z){let T=fe.get(S);T.__webglFramebuffer=z,T.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,T=0){B=S,w=z,M=T;let k=!0,q=null,ce=!1,xe=!1;if(S){let we=fe.get(S);we.__useDefaultFramebuffer!==void 0?(ne.bindFramebuffer(U.FRAMEBUFFER,null),k=!1):we.__webglFramebuffer===void 0?R.setupRenderTarget(S):we.__hasExternalTextures&&R.rebindTextures(S,fe.get(S.texture).__webglTexture,fe.get(S.depthTexture).__webglTexture);let Ye=S.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(xe=!0);let Le=fe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Le[z])?q=Le[z][T]:q=Le[z],ce=!0):X.isWebGL2&&S.samples>0&&R.useMultisampledRTT(S)===!1?q=fe.get(S).__webglMultisampledFramebuffer:Array.isArray(Le)?q=Le[T]:q=Le,x.copy(S.viewport),F.copy(S.scissor),K=S.scissorTest}else x.copy(L).multiplyScalar(j).floor(),F.copy(H).multiplyScalar(j).floor(),K=he;if(ne.bindFramebuffer(U.FRAMEBUFFER,q)&&X.drawBuffers&&k&&ne.drawBuffers(S,q),ne.viewport(x),ne.scissor(F),ne.setScissorTest(K),ce){let we=fe.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,we.__webglTexture,T)}else if(xe){let we=fe.get(S.texture),Ye=z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.__webglTexture,T||0,Ye)}Y=-1},this.readRenderTargetPixels=function(S,z,T,k,q,ce,xe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=fe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){ne.bindFramebuffer(U.FRAMEBUFFER,we);try{let Ye=S.texture,Le=Ye.format,qe=Ye.type;if(Le!==ri&&Ee.convert(Le)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Te=qe===pr&&(te.has("EXT_color_buffer_half_float")||X.isWebGL2&&te.has("EXT_color_buffer_float"));if(qe!==qi&&Ee.convert(qe)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(qe===Di&&(X.isWebGL2||te.has("OES_texture_float")||te.has("WEBGL_color_buffer_float")))&&!Te){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-k&&T>=0&&T<=S.height-q&&U.readPixels(z,T,k,q,Ee.convert(Le),Ee.convert(qe),ce)}finally{let Ye=B!==null?fe.get(B).__webglFramebuffer:null;ne.bindFramebuffer(U.FRAMEBUFFER,Ye)}}},this.copyFramebufferToTexture=function(S,z,T=0){let k=Math.pow(2,-T),q=Math.floor(z.image.width*k),ce=Math.floor(z.image.height*k);R.setTexture2D(z,0),U.copyTexSubImage2D(U.TEXTURE_2D,T,0,0,S.x,S.y,q,ce),ne.unbindTexture()},this.copyTextureToTexture=function(S,z,T,k=0){let q=z.image.width,ce=z.image.height,xe=Ee.convert(T.format),we=Ee.convert(T.type);R.setTexture2D(T,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,T.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,T.unpackAlignment),z.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,k,S.x,S.y,q,ce,xe,we,z.image.data):z.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,k,S.x,S.y,z.mipmaps[0].width,z.mipmaps[0].height,xe,z.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,k,S.x,S.y,xe,we,z.image),k===0&&T.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),ne.unbindTexture()},this.copyTextureToTexture3D=function(S,z,T,k,q=0){if(E.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ce=S.max.x-S.min.x+1,xe=S.max.y-S.min.y+1,we=S.max.z-S.min.z+1,Ye=Ee.convert(k.format),Le=Ee.convert(k.type),qe;if(k.isData3DTexture)R.setTexture3D(k,0),qe=U.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)R.setTexture2DArray(k,0),qe=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let Te=U.getParameter(U.UNPACK_ROW_LENGTH),wt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Vt=U.getParameter(U.UNPACK_SKIP_PIXELS),Lt=U.getParameter(U.UNPACK_SKIP_ROWS),fi=U.getParameter(U.UNPACK_SKIP_IMAGES),ut=T.isCompressedTexture?T.mipmaps[q]:T.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,ut.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ut.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,S.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,S.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,S.min.z),T.isDataTexture||T.isData3DTexture?U.texSubImage3D(qe,q,z.x,z.y,z.z,ce,xe,we,Ye,Le,ut.data):T.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(qe,q,z.x,z.y,z.z,ce,xe,we,Ye,ut.data)):U.texSubImage3D(qe,q,z.x,z.y,z.z,ce,xe,we,Ye,Le,ut),U.pixelStorei(U.UNPACK_ROW_LENGTH,Te),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,wt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Vt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Lt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,fi),q===0&&k.generateMipmaps&&U.generateMipmap(qe),ne.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?R.setTextureCube(S,0):S.isData3DTexture?R.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?R.setTexture2DArray(S,0):R.setTexture2D(S,0),ne.unbindTexture()},this.resetState=function(){w=0,M=0,B=null,ne.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Zo?"display-p3":"srgb",t.unpackColorSpace=_e.workingColorSpace===Zn?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===st?os:oc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===os?st:Si}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Eo=class extends mr{};Eo.prototype.isWebGL1Renderer=!0;var Ir=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var GV=new y;var FV=new y,KV=new y,zV=new y,DV=new ee,PV=new ee,OV=new ze,qV=new y,TV=new y,bV=new y,WV=new ee,kV=new ee,jV=new ee;var JV=new y,LV=new y;var NV=new y,HV=new Et,ZV=new Et,XV=new y,_V=new ze,$V=new y,em=new ai,tm=new ze,im=new ls;var sm=new ze,rm=new ze;var Cr=class extends Dt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new ze,ql=new ze,gn=[],Tl=new kt,VE=new ze,ar=new Je,or=new ai,vr=class extends Je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,VE)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ks),Tl.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Tl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ks),or.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(i),e.ray.intersectsSphere(or)!==!1))for(let n=0;n<r;n++){this.getMatrixAt(n,Ks),ql.multiplyMatrices(i,Ks),ar.matrixWorld=ql,ar.raycast(e,gn);for(let a=0,o=gn.length;a<o;a++){let A=gn[a];A.instanceId=n,A.object=this,t.push(A)}gn.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Vo=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let n=i[this.index];r.push(n),this.index++,n.start=e.start,n.count=e.count,n.z=t}reset(){this.list.length=0,this.index=0}};var nm=new ze,am=new ze,om=new ze,Am=new ze,lm=new Ns,cm=new kt,hm=new ai,um=new y,gm=new Vo,pm=new Je;var dm=new y,fm=new y,Em=new ze,Vm=new ls,mm=new ai;var Im=new y,Cm=new y;var vm=new ze,xm=new ls,Bm=new ai,Mm=new y;var Dn=class extends Tt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Rt,this.minFilter=Rt,this.generateMipmaps=!1,this.needsUpdate=!0}};var Pn=class extends Tt{constructor(e,t,i,r,n,a,o,A,c){super(e,t,i,r,n,a,o,A,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_t=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),n=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),n+=i.distanceTo(r),t.push(n),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,n=i.length,a;t?a=t:a=e*i[n-1];let o=0,A=n-1,c;for(;o<=A;)if(r=Math.floor(o+(A-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)A=r-1;else{A=r;break}if(r=A,i[r]===a)return r/(n-1);let l=i[r],h=i[r+1]-l,u=(a-l)/h;return(r+u)/(n-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let n=this.getPoint(i),a=this.getPoint(r),o=t||(n.isVector2?new ee:new y);return o.copy(a).sub(n).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new y,r=[],n=[],a=[],o=new y,A=new ze;for(let g=0;g<=e;g++){let f=g/e;r[g]=this.getTangentAt(f,new y)}n[0]=new y,a[0]=new y;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),h=Math.abs(r[0].y),u=Math.abs(r[0].z);l<=c&&(c=l,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),n[0].crossVectors(r[0],o),a[0].crossVectors(r[0],n[0]);for(let g=1;g<=e;g++){if(n[g]=n[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(r[g-1],r[g]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(mt(r[g-1].dot(r[g]),-1,1));n[g].applyMatrix4(A.makeRotationAxis(o,f))}a[g].crossVectors(r[g],n[g])}if(t===!0){let g=Math.acos(mt(n[0].dot(n[e]),-1,1));g/=e,r[0].dot(o.crossVectors(n[0],n[e]))>0&&(g=-g);for(let f=1;f<=e;f++)n[f].applyMatrix4(A.makeRotationAxis(r[f],g*f)),a[f].crossVectors(r[f],n[f])}return{tangents:r,normals:n,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xr=class extends _t{constructor(e=0,t=0,i=1,r=1,n=0,a=Math.PI*2,o=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=n,this.aEndAngle=a,this.aClockwise=o,this.aRotation=A}getPoint(e,t){let i=t||new ee,r=Math.PI*2,n=this.aEndAngle-this.aStartAngle,a=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=r;for(;n>r;)n-=r;n<Number.EPSILON&&(a?n=0:n=r),this.aClockwise===!0&&!a&&(n===r?n=-r:n=n-r);let o=this.aStartAngle+e*n,A=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=A-this.aX,g=c-this.aY;A=u*l-g*h+this.aX,c=u*h+g*l+this.aY}return i.set(A,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mo=class extends xr{constructor(e,t,i,r,n,a){super(e,t,i,i,r,n,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $o(){let s=0,e=0,t=0,i=0;function r(n,a,o,A){s=n,e=o,t=-3*n+3*a-2*o-A,i=2*n-2*a+o+A}return{initCatmullRom:function(n,a,o,A,c){r(a,o,c*(o-n),c*(A-a))},initNonuniformCatmullRom:function(n,a,o,A,c,l,h){let u=(a-n)/c-(o-n)/(c+l)+(o-a)/l,g=(o-a)/l-(A-a)/(l+h)+(A-o)/h;u*=l,g*=l,r(a,o,u,g)},calc:function(n){let a=n*n,o=a*n;return s+e*n+t*a+i*o}}}var pn=new y,Wa=new $o,ka=new $o,ja=new $o,Br=class extends _t{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new y){let i=t,r=this.points,n=r.length,a=(n-(this.closed?0:1))*e,o=Math.floor(a),A=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/n)+1)*n:A===0&&o===n-1&&(o=n-2,A=1);let c,l;this.closed||o>0?c=r[(o-1)%n]:(pn.subVectors(r[0],r[1]).add(r[0]),c=pn);let h=r[o%n],u=r[(o+1)%n];if(this.closed||o+2<n?l=r[(o+2)%n]:(pn.subVectors(r[n-1],r[n-2]).add(r[n-1]),l=pn),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(h),g),V=Math.pow(h.distanceToSquared(u),g),d=Math.pow(u.distanceToSquared(l),g);V<1e-4&&(V=1),f<1e-4&&(f=V),d<1e-4&&(d=V),Wa.initNonuniformCatmullRom(c.x,h.x,u.x,l.x,f,V,d),ka.initNonuniformCatmullRom(c.y,h.y,u.y,l.y,f,V,d),ja.initNonuniformCatmullRom(c.z,h.z,u.z,l.z,f,V,d)}else this.curveType==="catmullrom"&&(Wa.initCatmullRom(c.x,h.x,u.x,l.x,this.tension),ka.initCatmullRom(c.y,h.y,u.y,l.y,this.tension),ja.initCatmullRom(c.z,h.z,u.z,l.z,this.tension));return i.set(Wa.calc(A),ka.calc(A),ja.calc(A)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new y().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bl(s,e,t,i,r){let n=(i-e)*.5,a=(r-t)*.5,o=s*s,A=s*o;return(2*t-2*i+n+a)*A+(-3*t+3*i-2*n-a)*o+n*s+t}function mE(s,e){let t=1-s;return t*t*e}function IE(s,e){return 2*(1-s)*s*e}function CE(s,e){return s*s*e}function hr(s,e,t,i){return mE(s,e)+IE(s,t)+CE(s,i)}function vE(s,e){let t=1-s;return t*t*t*e}function xE(s,e){let t=1-s;return 3*t*t*s*e}function BE(s,e){return 3*(1-s)*s*s*e}function ME(s,e){return s*s*s*e}function ur(s,e,t,i,r){return vE(s,e)+xE(s,t)+BE(s,i)+ME(s,r)}var On=class extends _t{constructor(e=new ee,t=new ee,i=new ee,r=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ee){let i=t,r=this.v0,n=this.v1,a=this.v2,o=this.v3;return i.set(ur(e,r.x,n.x,a.x,o.x),ur(e,r.y,n.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends _t{constructor(e=new y,t=new y,i=new y,r=new y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new y){let i=t,r=this.v0,n=this.v1,a=this.v2,o=this.v3;return i.set(ur(e,r.x,n.x,a.x,o.x),ur(e,r.y,n.y,a.y,o.y),ur(e,r.z,n.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qn=class extends _t{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends _t{constructor(e=new y,t=new y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new y){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tn=class extends _t{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){let i=t,r=this.v0,n=this.v1,a=this.v2;return i.set(hr(e,r.x,n.x,a.x),hr(e,r.y,n.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bn=class extends _t{constructor(e=new y,t=new y,i=new y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new y){let i=t,r=this.v0,n=this.v1,a=this.v2;return i.set(hr(e,r.x,n.x,a.x),hr(e,r.y,n.y,a.y),hr(e,r.z,n.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wn=class extends _t{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let i=t,r=this.points,n=(r.length-1)*e,a=Math.floor(n),o=n-a,A=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(bl(o,A.x,c.x,l.x,h.x),bl(o,A.y,c.y,l.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ee().fromArray(r))}return this}},kn=Object.freeze({__proto__:null,ArcCurve:mo,CatmullRomCurve3:Br,CubicBezierCurve:On,CubicBezierCurve3:Io,EllipseCurve:xr,LineCurve:qn,LineCurve3:Co,QuadraticBezierCurve:Tn,QuadraticBezierCurve3:bn,SplineCurve:Wn}),vo=class extends _t{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kn[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),n=0;for(;n<r.length;){if(r[n]>=i){let a=r[n]-i,o=this.curves[n],A=o.getLength(),c=A===0?0:1-a/A;return o.getPointAt(c,t)}n++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,n=this.curves;r<n.length;r++){let a=n[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,A=a.getPoints(o);for(let c=0;c<A.length;c++){let l=A[c];i&&i.equals(l)||(t.push(l),i=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new kn[r.type]().fromJSON(r))}return this}},Mr=class extends vo{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new qn(this.currentPoint.clone(),new ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let n=new Tn(this.currentPoint.clone(),new ee(e,t),new ee(i,r));return this.curves.push(n),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,n,a){let o=new On(this.currentPoint.clone(),new ee(e,t),new ee(i,r),new ee(n,a));return this.curves.push(o),this.currentPoint.set(n,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Wn(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,n,a){let o=this.currentPoint.x,A=this.currentPoint.y;return this.absarc(e+o,t+A,i,r,n,a),this}absarc(e,t,i,r,n,a){return this.absellipse(e,t,i,i,r,n,a),this}ellipse(e,t,i,r,n,a,o,A){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,i,r,n,a,o,A),this}absellipse(e,t,i,r,n,a,o,A){let c=new xr(e,t,i,r,n,a,o,A);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jn=class s extends ct{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=mt(r,0,Math.PI*2);let n=[],a=[],o=[],A=[],c=[],l=1/t,h=new y,u=new ee,g=new y,f=new y,V=new y,d=0,p=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:d=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,g.x=p*1,g.y=-d,g.z=p*0,V.copy(g),g.normalize(),A.push(g.x,g.y,g.z);break;case e.length-1:A.push(V.x,V.y,V.z);break;default:d=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,g.x=p*1,g.y=-d,g.z=p*0,f.copy(g),g.x+=V.x,g.y+=V.y,g.z+=V.z,g.normalize(),A.push(g.x,g.y,g.z),V.copy(f)}for(let m=0;m<=t;m++){let E=i+m*l*r,I=Math.sin(E),w=Math.cos(E);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*I,h.y=e[M].y,h.z=e[M].x*w,a.push(h.x,h.y,h.z),u.x=m/t,u.y=M/(e.length-1),o.push(u.x,u.y);let B=A[3*M+0]*I,Y=A[3*M+1],C=A[3*M+0]*w;c.push(B,Y,C)}}for(let m=0;m<t;m++)for(let E=0;E<e.length-1;E++){let I=E+m*e.length,w=I,M=I+e.length,B=I+e.length+1,Y=I+1;n.push(w,M,Y),n.push(B,Y,M)}this.setIndex(n),this.setAttribute("position",new Ue(a,3)),this.setAttribute("uv",new Ue(o,2)),this.setAttribute("normal",new Ue(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},xo=class s extends jn{constructor(e=1,t=1,i=4,r=8){let n=new Mr;n.absarc(0,-t/2,e,Math.PI*1.5,0),n.absarc(0,t/2,e,0,Math.PI*.5),super(n.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},Jn=class s extends ct{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let n=[],a=[],o=[],A=[],c=new y,l=new ee;a.push(0,0,0),o.push(0,0,1),A.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let g=i+h/t*r;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,A.push(l.x,l.y)}for(let h=1;h<=t;h++)n.push(h,h+1,0);this.setIndex(n),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},us=class s extends ct{constructor(e=1,t=1,i=1,r=32,n=1,a=!1,o=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:n,openEnded:a,thetaStart:o,thetaLength:A};let c=this;r=Math.floor(r),n=Math.floor(n);let l=[],h=[],u=[],g=[],f=0,V=[],d=i/2,p=0;m(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new Ue(h,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(g,2));function m(){let I=new y,w=new y,M=0,B=(t-e)/i;for(let Y=0;Y<=n;Y++){let C=[],x=Y/n,F=x*(t-e)+e;for(let K=0;K<=r;K++){let N=K/r,G=N*A+o,D=Math.sin(G),J=Math.cos(G);w.x=F*D,w.y=-x*i+d,w.z=F*J,h.push(w.x,w.y,w.z),I.set(D,B,J).normalize(),u.push(I.x,I.y,I.z),g.push(N,1-x),C.push(f++)}V.push(C)}for(let Y=0;Y<r;Y++)for(let C=0;C<n;C++){let x=V[C][Y],F=V[C+1][Y],K=V[C+1][Y+1],N=V[C][Y+1];l.push(x,F,N),l.push(F,K,N),M+=6}c.addGroup(p,M,0),p+=M}function E(I){let w=f,M=new ee,B=new y,Y=0,C=I===!0?e:t,x=I===!0?1:-1;for(let K=1;K<=r;K++)h.push(0,d*x,0),u.push(0,x,0),g.push(.5,.5),f++;let F=f;for(let K=0;K<=r;K++){let N=K/r*A+o,G=Math.cos(N),D=Math.sin(N);B.x=C*D,B.y=d*x,B.z=C*G,h.push(B.x,B.y,B.z),u.push(0,x,0),M.x=G*.5+.5,M.y=D*.5*x+.5,g.push(M.x,M.y),f++}for(let K=0;K<r;K++){let N=w+K,G=F+K;I===!0?l.push(G,G+1,N):l.push(G+1,G,N),Y+=3}c.addGroup(p,Y,I===!0?1:2),p+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bo=class s extends us{constructor(e=1,t=1,i=32,r=1,n=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,n,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:n,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gs=class s extends ct{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let n=[],a=[];o(r),c(i),l(),this.setAttribute("position",new Ue(n,3)),this.setAttribute("normal",new Ue(n.slice(),3)),this.setAttribute("uv",new Ue(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(m){let E=new y,I=new y,w=new y;for(let M=0;M<t.length;M+=3)g(t[M+0],E),g(t[M+1],I),g(t[M+2],w),A(E,I,w,m)}function A(m,E,I,w){let M=w+1,B=[];for(let Y=0;Y<=M;Y++){B[Y]=[];let C=m.clone().lerp(I,Y/M),x=E.clone().lerp(I,Y/M),F=M-Y;for(let K=0;K<=F;K++)K===0&&Y===M?B[Y][K]=C:B[Y][K]=C.clone().lerp(x,K/F)}for(let Y=0;Y<M;Y++)for(let C=0;C<2*(M-Y)-1;C++){let x=Math.floor(C/2);C%2===0?(u(B[Y][x+1]),u(B[Y+1][x]),u(B[Y][x])):(u(B[Y][x+1]),u(B[Y+1][x+1]),u(B[Y+1][x]))}}function c(m){let E=new y;for(let I=0;I<n.length;I+=3)E.x=n[I+0],E.y=n[I+1],E.z=n[I+2],E.normalize().multiplyScalar(m),n[I+0]=E.x,n[I+1]=E.y,n[I+2]=E.z}function l(){let m=new y;for(let E=0;E<n.length;E+=3){m.x=n[E+0],m.y=n[E+1],m.z=n[E+2];let I=d(m)/2/Math.PI+.5,w=p(m)/Math.PI+.5;a.push(I,1-w)}f(),h()}function h(){for(let m=0;m<a.length;m+=6){let E=a[m+0],I=a[m+2],w=a[m+4],M=Math.max(E,I,w),B=Math.min(E,I,w);M>.9&&B<.1&&(E<.2&&(a[m+0]+=1),I<.2&&(a[m+2]+=1),w<.2&&(a[m+4]+=1))}}function u(m){n.push(m.x,m.y,m.z)}function g(m,E){let I=m*3;E.x=e[I+0],E.y=e[I+1],E.z=e[I+2]}function f(){let m=new y,E=new y,I=new y,w=new y,M=new ee,B=new ee,Y=new ee;for(let C=0,x=0;C<n.length;C+=9,x+=6){m.set(n[C+0],n[C+1],n[C+2]),E.set(n[C+3],n[C+4],n[C+5]),I.set(n[C+6],n[C+7],n[C+8]),M.set(a[x+0],a[x+1]),B.set(a[x+2],a[x+3]),Y.set(a[x+4],a[x+5]),w.copy(m).add(E).add(I).divideScalar(3);let F=d(w);V(M,x+0,m,F),V(B,x+2,E,F),V(Y,x+4,I,F)}}function V(m,E,I,w){w<0&&m.x===1&&(a[E]=m.x-1),I.x===0&&I.z===0&&(a[E]=w/2/Math.PI+.5)}function d(m){return Math.atan2(m.z,-m.x)}function p(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Mo=class s extends gs{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},dn=new y,fn=new y,Ja=new y,En=new rs,So=class extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Ts*t),n=e.getIndex(),a=e.getAttribute("position"),o=n?n.count:a.count,A=[0,0,0],c=["a","b","c"],l=new Array(3),h={},u=[];for(let g=0;g<o;g+=3){n?(A[0]=n.getX(g),A[1]=n.getX(g+1),A[2]=n.getX(g+2)):(A[0]=g,A[1]=g+1,A[2]=g+2);let{a:f,b:V,c:d}=En;if(f.fromBufferAttribute(a,A[0]),V.fromBufferAttribute(a,A[1]),d.fromBufferAttribute(a,A[2]),En.getNormal(Ja),l[0]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,l[1]=`${Math.round(V.x*i)},${Math.round(V.y*i)},${Math.round(V.z*i)}`,l[2]=`${Math.round(d.x*i)},${Math.round(d.y*i)},${Math.round(d.z*i)}`,!(l[0]===l[1]||l[1]===l[2]||l[2]===l[0]))for(let p=0;p<3;p++){let m=(p+1)%3,E=l[p],I=l[m],w=En[c[p]],M=En[c[m]],B=`${E}_${I}`,Y=`${I}_${E}`;Y in h&&h[Y]?(Ja.dot(h[Y].normal)<=r&&(u.push(w.x,w.y,w.z),u.push(M.x,M.y,M.z)),h[Y]=null):B in h||(h[B]={index0:A[p],index1:A[m],normal:Ja.clone()})}}for(let g in h)if(h[g]){let{index0:f,index1:V}=h[g];dn.fromBufferAttribute(a,f),fn.fromBufferAttribute(a,V),u.push(dn.x,dn.y,dn.z),u.push(fn.x,fn.y,fn.z)}this.setAttribute("position",new Ue(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ai=class extends Mr{constructor(e){super(e),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Mr().fromJSON(r))}return this}},SE={triangulate:function(s,e,t=2){let i=e&&e.length,r=i?e[0]*t:s.length,n=Ic(s,0,r,t,!0),a=[];if(!n||n.next===n.prev)return a;let o,A,c,l,h,u,g;if(i&&(n=UE(s,e,n,t)),s.length>80*t){o=c=s[0],A=l=s[1];for(let f=t;f<r;f+=t)h=s[f],u=s[f+1],h<o&&(o=h),u<A&&(A=u),h>c&&(c=h),u>l&&(l=u);g=Math.max(c-o,l-A),g=g!==0?32767/g:0}return Sr(n,a,t,o,A,g,0),a}};function Ic(s,e,t,i,r){let n,a;if(r===bE(s,e,t,i)>0)for(n=e;n<t;n+=i)a=Wl(n,s[n],s[n+1],a);else for(n=t-i;n>=e;n-=i)a=Wl(n,s[n],s[n+1],a);return a&&_n(a,a.next)&&(wr(a),a=a.next),a}function ps(s,e){if(!s)return s;e||(e=s);let t=s,i;do if(i=!1,!t.steiner&&(_n(t,t.next)||at(t.prev,t,t.next)===0)){if(wr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Sr(s,e,t,i,r,n,a){if(!s)return;!a&&n&&zE(s,i,r,n);let o=s,A,c;for(;s.prev!==s.next;){if(A=s.prev,c=s.next,n?wE(s,i,r,n):RE(s)){e.push(A.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),wr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=yE(ps(s),e,t),Sr(s,e,t,i,r,n,2)):a===2&&YE(s,e,t,i,r,n):Sr(ps(s),e,t,i,r,n,1);break}}}function RE(s){let e=s.prev,t=s,i=s.next;if(at(e,t,i)>=0)return!1;let r=e.x,n=t.x,a=i.x,o=e.y,A=t.y,c=i.y,l=r<n?r<a?r:a:n<a?n:a,h=o<A?o<c?o:c:A<c?A:c,u=r>n?r>a?r:a:n>a?n:a,g=o>A?o>c?o:c:A>c?A:c,f=i.next;for(;f!==e;){if(f.x>=l&&f.x<=u&&f.y>=h&&f.y<=g&&Os(r,o,n,A,a,c,f.x,f.y)&&at(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function wE(s,e,t,i){let r=s.prev,n=s,a=s.next;if(at(r,n,a)>=0)return!1;let o=r.x,A=n.x,c=a.x,l=r.y,h=n.y,u=a.y,g=o<A?o<c?o:c:A<c?A:c,f=l<h?l<u?l:u:h<u?h:u,V=o>A?o>c?o:c:A>c?A:c,d=l>h?l>u?l:u:h>u?h:u,p=Ro(g,f,e,t,i),m=Ro(V,d,e,t,i),E=s.prevZ,I=s.nextZ;for(;E&&E.z>=p&&I&&I.z<=m;){if(E.x>=g&&E.x<=V&&E.y>=f&&E.y<=d&&E!==r&&E!==a&&Os(o,l,A,h,c,u,E.x,E.y)&&at(E.prev,E,E.next)>=0||(E=E.prevZ,I.x>=g&&I.x<=V&&I.y>=f&&I.y<=d&&I!==r&&I!==a&&Os(o,l,A,h,c,u,I.x,I.y)&&at(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;E&&E.z>=p;){if(E.x>=g&&E.x<=V&&E.y>=f&&E.y<=d&&E!==r&&E!==a&&Os(o,l,A,h,c,u,E.x,E.y)&&at(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;I&&I.z<=m;){if(I.x>=g&&I.x<=V&&I.y>=f&&I.y<=d&&I!==r&&I!==a&&Os(o,l,A,h,c,u,I.x,I.y)&&at(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function yE(s,e,t){let i=s;do{let r=i.prev,n=i.next.next;!_n(r,n)&&Cc(r,i,i.next,n)&&Rr(r,n)&&Rr(n,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(n.i/t|0),wr(i),wr(i.next),i=s=n),i=i.next}while(i!==s);return ps(i)}function YE(s,e,t,i,r,n){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&OE(a,o)){let A=vc(a,o);a=ps(a,a.next),A=ps(A,A.next),Sr(a,e,t,i,r,n,0),Sr(A,e,t,i,r,n,0);return}o=o.next}a=a.next}while(a!==s)}function UE(s,e,t,i){let r=[],n,a,o,A,c;for(n=0,a=e.length;n<a;n++)o=e[n]*i,A=n<a-1?e[n+1]*i:s.length,c=Ic(s,o,A,i,!1),c===c.next&&(c.steiner=!0),r.push(PE(c));for(r.sort(QE),n=0;n<r.length;n++)t=GE(r[n],t);return t}function QE(s,e){return s.x-e.x}function GE(s,e){let t=FE(s,e);if(!t)return e;let i=vc(t,s);return ps(i,i.next),ps(t,t.next)}function FE(s,e){let t=e,i=-1/0,r,n=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>i&&(i=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,A=r.x,c=r.y,l=1/0,h;t=r;do n>=t.x&&t.x>=A&&n!==t.x&&Os(a<c?n:i,a,A,c,a<c?i:n,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(n-t.x),Rr(t,s)&&(h<l||h===l&&(t.x>r.x||t.x===r.x&&KE(r,t)))&&(r=t,l=h)),t=t.next;while(t!==o);return r}function KE(s,e){return at(s.prev,s,e.prev)<0&&at(e.next,s,s.next)<0}function zE(s,e,t,i){let r=s;do r.z===0&&(r.z=Ro(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==s);r.prevZ.nextZ=null,r.prevZ=null,DE(r)}function DE(s){let e,t,i,r,n,a,o,A,c=1;do{for(t=s,s=null,n=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(A=c;o>0||A>0&&i;)o!==0&&(A===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,A--),n?n.nextZ=r:s=r,r.prevZ=n,n=r;t=i}n.nextZ=null,c*=2}while(a>1);return s}function Ro(s,e,t,i,r){return s=(s-t)*r|0,e=(e-i)*r|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function PE(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Os(s,e,t,i,r,n,a,o){return(r-a)*(e-o)>=(s-a)*(n-o)&&(s-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(n-o)>=(r-a)*(i-o)}function OE(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!qE(s,e)&&(Rr(s,e)&&Rr(e,s)&&TE(s,e)&&(at(s.prev,s,e.prev)||at(s,e.prev,e))||_n(s,e)&&at(s.prev,s,s.next)>0&&at(e.prev,e,e.next)>0)}function at(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function _n(s,e){return s.x===e.x&&s.y===e.y}function Cc(s,e,t,i){let r=mn(at(s,e,t)),n=mn(at(s,e,i)),a=mn(at(t,i,s)),o=mn(at(t,i,e));return!!(r!==n&&a!==o||r===0&&Vn(s,t,e)||n===0&&Vn(s,i,e)||a===0&&Vn(t,s,i)||o===0&&Vn(t,e,i))}function Vn(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function mn(s){return s>0?1:s<0?-1:0}function qE(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Cc(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Rr(s,e){return at(s.prev,s,s.next)<0?at(s,e,s.next)>=0&&at(s,s.prev,e)>=0:at(s,e,s.prev)<0||at(s,s.next,e)<0}function TE(s,e){let t=s,i=!1,r=(s.x+e.x)/2,n=(s.y+e.y)/2;do t.y>n!=t.next.y>n&&t.next.y!==t.y&&r<(t.next.x-t.x)*(n-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==s);return i}function vc(s,e){let t=new wo(s.i,s.x,s.y),i=new wo(e.i,e.x,e.y),r=s.next,n=e.prev;return s.next=e,e.prev=s,t.next=r,r.prev=t,i.next=t,t.prev=i,n.next=i,i.prev=n,i}function Wl(s,e,t,i){let r=new wo(s,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function wr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function wo(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bE(s,e,t,i){let r=0;for(let n=e,a=t-i;n<t;n+=i)r+=(s[a]-s[n])*(s[n+1]+s[a+1]),a=n;return r}var Ti=class s{static area(e){let t=e.length,i=0;for(let r=t-1,n=0;n<t;r=n++)i+=e[r].x*e[n].y-e[n].x*e[r].y;return i*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],r=[],n=[];kl(e),jl(i,e);let a=e.length;t.forEach(kl);for(let A=0;A<t.length;A++)r.push(a),a+=t[A].length,jl(i,t[A]);let o=SE.triangulate(i,r);for(let A=0;A<o.length;A+=3)n.push(o.slice(A,A+3));return n}};function kl(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function jl(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var yr=class s extends ct{constructor(e=new Ai([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],n=[];for(let o=0,A=e.length;o<A;o++){let c=e[o];a(c)}this.setAttribute("position",new Ue(r,3)),this.setAttribute("uv",new Ue(n,2)),this.computeVertexNormals();function a(o){let A=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:g-.1,V=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:WE,E,I=!1,w,M,B,Y;p&&(E=p.getSpacedPoints(l),I=!0,u=!1,w=p.computeFrenetFrames(l,!1),M=new y,B=new y,Y=new y),u||(d=0,g=0,f=0,V=0);let C=o.extractPoints(c),x=C.shape,F=C.holes;if(!Ti.isClockWise(x)){x=x.reverse();for(let Z=0,U=F.length;Z<U;Z++){let ae=F[Z];Ti.isClockWise(ae)&&(F[Z]=ae.reverse())}}let K=Ti.triangulateShape(x,F),N=x;for(let Z=0,U=F.length;Z<U;Z++){let ae=F[Z];x=x.concat(ae)}function G(Z,U,ae){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(U,ae)}let D=x.length,J=K.length;function j(Z,U,ae){let te,X,ne,ve=Z.x-U.x,fe=Z.y-U.y,R=ae.x-Z.x,v=ae.y-Z.y,O=ve*ve+fe*fe,se=ve*v-fe*R;if(Math.abs(se)>Number.EPSILON){let _=Math.sqrt(O),re=Math.sqrt(R*R+v*v),Ie=U.x-fe/_,ue=U.y+ve/_,de=ae.x-v/re,Se=ae.y+R/re,Fe=((de-Ie)*v-(Se-ue)*R)/(ve*v-fe*R);te=Ie+ve*Fe-Z.x,X=ue+fe*Fe-Z.y;let ie=te*te+X*X;if(ie<=2)return new ee(te,X);ne=Math.sqrt(ie/2)}else{let _=!1;ve>Number.EPSILON?R>Number.EPSILON&&(_=!0):ve<-Number.EPSILON?R<-Number.EPSILON&&(_=!0):Math.sign(fe)===Math.sign(v)&&(_=!0),_?(te=-fe,X=ve,ne=Math.sqrt(O)):(te=ve,X=fe,ne=Math.sqrt(O/2))}return new ee(te/ne,X/ne)}let P=[];for(let Z=0,U=N.length,ae=U-1,te=Z+1;Z<U;Z++,ae++,te++)ae===U&&(ae=0),te===U&&(te=0),P[Z]=j(N[Z],N[ae],N[te]);let b=[],L,H=P.concat();for(let Z=0,U=F.length;Z<U;Z++){let ae=F[Z];L=[];for(let te=0,X=ae.length,ne=X-1,ve=te+1;te<X;te++,ne++,ve++)ne===X&&(ne=0),ve===X&&(ve=0),L[te]=j(ae[te],ae[ne],ae[ve]);b.push(L),H=H.concat(L)}for(let Z=0;Z<d;Z++){let U=Z/d,ae=g*Math.cos(U*Math.PI/2),te=f*Math.sin(U*Math.PI/2)+V;for(let X=0,ne=N.length;X<ne;X++){let ve=G(N[X],P[X],te);pe(ve.x,ve.y,-ae)}for(let X=0,ne=F.length;X<ne;X++){let ve=F[X];L=b[X];for(let fe=0,R=ve.length;fe<R;fe++){let v=G(ve[fe],L[fe],te);pe(v.x,v.y,-ae)}}}let he=f+V;for(let Z=0;Z<D;Z++){let U=u?G(x[Z],H[Z],he):x[Z];I?(B.copy(w.normals[0]).multiplyScalar(U.x),M.copy(w.binormals[0]).multiplyScalar(U.y),Y.copy(E[0]).add(B).add(M),pe(Y.x,Y.y,Y.z)):pe(U.x,U.y,0)}for(let Z=1;Z<=l;Z++)for(let U=0;U<D;U++){let ae=u?G(x[U],H[U],he):x[U];I?(B.copy(w.normals[Z]).multiplyScalar(ae.x),M.copy(w.binormals[Z]).multiplyScalar(ae.y),Y.copy(E[Z]).add(B).add(M),pe(Y.x,Y.y,Y.z)):pe(ae.x,ae.y,h/l*Z)}for(let Z=d-1;Z>=0;Z--){let U=Z/d,ae=g*Math.cos(U*Math.PI/2),te=f*Math.sin(U*Math.PI/2)+V;for(let X=0,ne=N.length;X<ne;X++){let ve=G(N[X],P[X],te);pe(ve.x,ve.y,h+ae)}for(let X=0,ne=F.length;X<ne;X++){let ve=F[X];L=b[X];for(let fe=0,R=ve.length;fe<R;fe++){let v=G(ve[fe],L[fe],te);I?pe(v.x,v.y+E[l-1].y,E[l-1].x+ae):pe(v.x,v.y,h+ae)}}}W(),$();function W(){let Z=r.length/3;if(u){let U=0,ae=D*U;for(let te=0;te<J;te++){let X=K[te];me(X[2]+ae,X[1]+ae,X[0]+ae)}U=l+d*2,ae=D*U;for(let te=0;te<J;te++){let X=K[te];me(X[0]+ae,X[1]+ae,X[2]+ae)}}else{for(let U=0;U<J;U++){let ae=K[U];me(ae[2],ae[1],ae[0])}for(let U=0;U<J;U++){let ae=K[U];me(ae[0]+D*l,ae[1]+D*l,ae[2]+D*l)}}i.addGroup(Z,r.length/3-Z,0)}function $(){let Z=r.length/3,U=0;Ve(N,U),U+=N.length;for(let ae=0,te=F.length;ae<te;ae++){let X=F[ae];Ve(X,U),U+=X.length}i.addGroup(Z,r.length/3-Z,1)}function Ve(Z,U){let ae=Z.length;for(;--ae>=0;){let te=ae,X=ae-1;X<0&&(X=Z.length-1);for(let ne=0,ve=l+d*2;ne<ve;ne++){let fe=D*ne,R=D*(ne+1),v=U+te+fe,O=U+X+fe,se=U+X+R,_=U+te+R;Qe(v,O,se,_)}}}function pe(Z,U,ae){A.push(Z),A.push(U),A.push(ae)}function me(Z,U,ae){Me(Z),Me(U),Me(ae);let te=r.length/3,X=m.generateTopUV(i,r,te-3,te-2,te-1);Ce(X[0]),Ce(X[1]),Ce(X[2])}function Qe(Z,U,ae,te){Me(Z),Me(U),Me(te),Me(U),Me(ae),Me(te);let X=r.length/3,ne=m.generateSideWallUV(i,r,X-6,X-3,X-2,X-1);Ce(ne[0]),Ce(ne[1]),Ce(ne[3]),Ce(ne[1]),Ce(ne[2]),Ce(ne[3])}function Me(Z){r.push(A[Z*3+0]),r.push(A[Z*3+1]),r.push(A[Z*3+2])}function Ce(Z){n.push(Z.x),n.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return kE(t,i,e)}static fromJSON(e,t){let i=[];for(let n=0,a=e.shapes.length;n<a;n++){let o=t[e.shapes[n]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new kn[r.type]().fromJSON(r)),new s(i,e.options)}},WE={generateTopUV:function(s,e,t,i,r){let n=e[t*3],a=e[t*3+1],o=e[i*3],A=e[i*3+1],c=e[r*3],l=e[r*3+1];return[new ee(n,a),new ee(o,A),new ee(c,l)]},generateSideWallUV:function(s,e,t,i,r,n){let a=e[t*3],o=e[t*3+1],A=e[t*3+2],c=e[i*3],l=e[i*3+1],h=e[i*3+2],u=e[r*3],g=e[r*3+1],f=e[r*3+2],V=e[n*3],d=e[n*3+1],p=e[n*3+2];return Math.abs(o-l)<Math.abs(a-c)?[new ee(a,1-A),new ee(c,1-h),new ee(u,1-f),new ee(V,1-p)]:[new ee(o,1-A),new ee(l,1-h),new ee(g,1-f),new ee(d,1-p)]}};function kE(s,e,t){if(t.shapes=[],Array.isArray(s))for(let i=0,r=s.length;i<r;i++){let n=s[i];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var yo=class s extends gs{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,n,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Yo=class s extends gs{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Uo=class s extends ct{constructor(e=.5,t=1,i=32,r=1,n=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:n,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],A=[],c=[],l=[],h=e,u=(t-e)/r,g=new y,f=new ee;for(let V=0;V<=r;V++){for(let d=0;d<=i;d++){let p=n+d/i*a;g.x=h*Math.cos(p),g.y=h*Math.sin(p),A.push(g.x,g.y,g.z),c.push(0,0,1),f.x=(g.x/t+1)/2,f.y=(g.y/t+1)/2,l.push(f.x,f.y)}h+=u}for(let V=0;V<r;V++){let d=V*(i+1);for(let p=0;p<i;p++){let m=p+d,E=m,I=m+i+1,w=m+i+2,M=m+1;o.push(E,I,M),o.push(I,w,M)}}this.setIndex(o),this.setAttribute("position",new Ue(A,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Zs=class s extends ct{constructor(e=new Ai([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],n=[],a=[],o=0,A=0;if(Array.isArray(e)===!1)c(e);else for(let l=0;l<e.length;l++)c(e[l]),this.addGroup(o,A,l),o+=A,A=0;this.setIndex(i),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(n,3)),this.setAttribute("uv",new Ue(a,2));function c(l){let h=r.length/3,u=l.extractPoints(t),g=u.shape,f=u.holes;Ti.isClockWise(g)===!1&&(g=g.reverse());for(let d=0,p=f.length;d<p;d++){let m=f[d];Ti.isClockWise(m)===!0&&(f[d]=m.reverse())}let V=Ti.triangulateShape(g,f);for(let d=0,p=f.length;d<p;d++){let m=f[d];g=g.concat(m)}for(let d=0,p=g.length;d<p;d++){let m=g[d];r.push(m.x,m.y,0),n.push(0,0,1),a.push(m.x,m.y)}for(let d=0,p=V.length;d<p;d++){let m=V[d],E=m[0]+h,I=m[1]+h,w=m[2]+h;i.push(E,I,w),A+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return jE(t,e)}static fromJSON(e,t){let i=[];for(let r=0,n=e.shapes.length;r<n;r++){let a=t[e.shapes[r]];i.push(a)}return new s(i,e.curveSegments)}};function jE(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,i=s.length;t<i;t++){let r=s[t];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e}var ds=class s extends ct{constructor(e=1,t=32,i=16,r=0,n=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:n,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let A=Math.min(a+o,Math.PI),c=0,l=[],h=new y,u=new y,g=[],f=[],V=[],d=[];for(let p=0;p<=i;p++){let m=[],E=p/i,I=0;p===0&&a===0?I=.5/t:p===i&&A===Math.PI&&(I=-.5/t);for(let w=0;w<=t;w++){let M=w/t;h.x=-e*Math.cos(r+M*n)*Math.sin(a+E*o),h.y=e*Math.cos(a+E*o),h.z=e*Math.sin(r+M*n)*Math.sin(a+E*o),f.push(h.x,h.y,h.z),u.copy(h).normalize(),V.push(u.x,u.y,u.z),d.push(M+I,1-E),m.push(c++)}l.push(m)}for(let p=0;p<i;p++)for(let m=0;m<t;m++){let E=l[p][m+1],I=l[p][m],w=l[p+1][m],M=l[p+1][m+1];(p!==0||a>0)&&g.push(E,I,M),(p!==i-1||A<Math.PI)&&g.push(I,w,M)}this.setIndex(g),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(V,3)),this.setAttribute("uv",new Ue(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Qo=class s extends gs{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Wi=class s extends ct{constructor(e=1,t=.4,i=12,r=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:n},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],A=[],c=[],l=new y,h=new y,u=new y;for(let g=0;g<=i;g++)for(let f=0;f<=r;f++){let V=f/r*n,d=g/i*Math.PI*2;h.x=(e+t*Math.cos(d))*Math.cos(V),h.y=(e+t*Math.cos(d))*Math.sin(V),h.z=t*Math.sin(d),o.push(h.x,h.y,h.z),l.x=e*Math.cos(V),l.y=e*Math.sin(V),u.subVectors(h,l).normalize(),A.push(u.x,u.y,u.z),c.push(f/r),c.push(g/i)}for(let g=1;g<=i;g++)for(let f=1;f<=r;f++){let V=(r+1)*g+f-1,d=(r+1)*(g-1)+f-1,p=(r+1)*(g-1)+f,m=(r+1)*g+f;a.push(V,d,m),a.push(d,p,m)}this.setIndex(a),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(A,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Go=class s extends ct{constructor(e=1,t=.4,i=64,r=8,n=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:n,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],A=[],c=[],l=[],h=new y,u=new y,g=new y,f=new y,V=new y,d=new y,p=new y;for(let E=0;E<=i;++E){let I=E/i*n*Math.PI*2;m(I,n,a,e,g),m(I+.01,n,a,e,f),d.subVectors(f,g),p.addVectors(f,g),V.crossVectors(d,p),p.crossVectors(V,d),V.normalize(),p.normalize();for(let w=0;w<=r;++w){let M=w/r*Math.PI*2,B=-t*Math.cos(M),Y=t*Math.sin(M);h.x=g.x+(B*p.x+Y*V.x),h.y=g.y+(B*p.y+Y*V.y),h.z=g.z+(B*p.z+Y*V.z),A.push(h.x,h.y,h.z),u.subVectors(h,g).normalize(),c.push(u.x,u.y,u.z),l.push(E/i),l.push(w/r)}}for(let E=1;E<=i;E++)for(let I=1;I<=r;I++){let w=(r+1)*(E-1)+(I-1),M=(r+1)*E+(I-1),B=(r+1)*E+I,Y=(r+1)*(E-1)+I;o.push(w,M,Y),o.push(M,B,Y)}this.setIndex(o),this.setAttribute("position",new Ue(A,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(l,2));function m(E,I,w,M,B){let Y=Math.cos(E),C=Math.sin(E),x=w/I*E,F=Math.cos(x);B.x=M*(2+F)*.5*Y,B.y=M*(2+F)*C*.5,B.z=M*Math.sin(x)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Yr=class s extends ct{constructor(e=new bn(new y(-1,-1,0),new y(-1,1,0),new y(1,1,0)),t=64,i=1,r=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:n};let a=e.computeFrenetFrames(t,n);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new y,A=new y,c=new ee,l=new y,h=[],u=[],g=[],f=[];V(),this.setIndex(f),this.setAttribute("position",new Ue(h,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(g,2));function V(){for(let E=0;E<t;E++)d(E);d(n===!1?t:0),m(),p()}function d(E){l=e.getPointAt(E/t,l);let I=a.normals[E],w=a.binormals[E];for(let M=0;M<=r;M++){let B=M/r*Math.PI*2,Y=Math.sin(B),C=-Math.cos(B);A.x=C*I.x+Y*w.x,A.y=C*I.y+Y*w.y,A.z=C*I.z+Y*w.z,A.normalize(),u.push(A.x,A.y,A.z),o.x=l.x+i*A.x,o.y=l.y+i*A.y,o.z=l.z+i*A.z,h.push(o.x,o.y,o.z)}}function p(){for(let E=1;E<=t;E++)for(let I=1;I<=r;I++){let w=(r+1)*(E-1)+(I-1),M=(r+1)*E+(I-1),B=(r+1)*E+I,Y=(r+1)*(E-1)+I;f.push(w,M,Y),f.push(M,B,Y)}}function m(){for(let E=0;E<=t;E++)for(let I=0;I<=r;I++)c.x=E/t,c.y=I/r,g.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new kn[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Fo=class extends ct{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new y,n=new y;if(e.index!==null){let a=e.attributes.position,o=e.index,A=e.groups;A.length===0&&(A=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,l=A.length;c<l;++c){let h=A[c],u=h.start,g=h.count;for(let f=u,V=u+g;f<V;f+=3)for(let d=0;d<3;d++){let p=o.getX(f+d),m=o.getX(f+(d+1)%3);r.fromBufferAttribute(a,p),n.fromBufferAttribute(a,m),Jl(r,n,i)===!0&&(t.push(r.x,r.y,r.z),t.push(n.x,n.y,n.z))}}}else{let a=e.attributes.position;for(let o=0,A=a.count/3;o<A;o++)for(let c=0;c<3;c++){let l=3*o+c,h=3*o+(c+1)%3;r.fromBufferAttribute(a,l),n.fromBufferAttribute(a,h),Jl(r,n,i)===!0&&(t.push(r.x,r.y,r.z),t.push(n.x,n.y,n.z))}}this.setAttribute("position",new Ue(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Jl(s,e,t){let i=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(i)===!0||t.has(r)===!0?!1:(t.add(i),t.add(r),!0)}var Sm=Object.freeze({__proto__:null,BoxGeometry:Xt,CapsuleGeometry:xo,CircleGeometry:Jn,ConeGeometry:Bo,CylinderGeometry:us,DodecahedronGeometry:Mo,EdgesGeometry:So,ExtrudeGeometry:yr,IcosahedronGeometry:yo,LatheGeometry:jn,OctahedronGeometry:Yo,PlaneGeometry:ht,PolyhedronGeometry:gs,RingGeometry:Uo,ShapeGeometry:Zs,SphereGeometry:ds,TetrahedronGeometry:Qo,TorusGeometry:Wi,TorusKnotGeometry:Go,TubeGeometry:Yr,WireframeGeometry:Fo});var li=class extends hs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ci=class extends li{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function In(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function JE(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Xs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],n=t[i-1];i:{e:{let a;t:{s:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<n)break s;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(n=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=n)){let o=t[1];e<o&&(i=2,n=o);for(let A=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===A)break;if(r=n,n=t[--i-1],e>=n)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],n=t[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,r)}return this.interpolate_(i,n,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,n=e*r;for(let a=0;a!==r;++a)t[a]=i[n+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ko=class extends Xs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ZA,endingEnd:ZA}}intervalChanged_(e,t,i){let r=this.parameterPositions,n=e-2,a=e+1,o=r[n],A=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case XA:n=e,o=2*t-i;break;case _A:n=r.length-2,o=t+r[n]-r[n+1];break;default:n=e,o=i}if(A===void 0)switch(this.getSettings_().endingEnd){case XA:a=e,A=2*i-t;break;case _A:a=1,A=i+r[1]-r[0];break;default:a=e-1,A=t}let c=(i-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(A-i),this._offsetPrev=n*l,this._offsetNext=a*l}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,c=A-o,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,g=this._weightNext,f=(i-t)/(r-t),V=f*f,d=V*f,p=-u*d+2*u*V-u*f,m=(1+u)*d+(-1.5-2*u)*V+(-.5+u)*f+1,E=(-1-g)*d+(1.5+g)*V+.5*f,I=g*d-g*V;for(let w=0;w!==o;++w)n[w]=p*a[l+w]+m*a[c+w]+E*a[A+w]+I*a[h+w];return n}},zo=class extends Xs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,c=A-o,l=(i-t)/(r-t),h=1-l;for(let u=0;u!==o;++u)n[u]=a[c+u]*h+a[A+u]*l;return n}},Do=class extends Xs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ni=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=In(t,this.TimeBufferType),this.values=In(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:In(e.times,Array),values:In(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vn:t=this.InterpolantFactoryMethodDiscrete;break;case xn:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vn;case this.InterpolantFactoryMethodLinear:return xn;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,n=0,a=r-1;for(;n!==r&&i[n]<e;)++n;for(;a!==-1&&i[a]>t;)--a;if(++a,n!==0||a!==r){n>=a&&(a=Math.max(a,1),n=a-1);let o=this.getValueSize();this.times=i.slice(n,a),this.values=this.values.slice(n*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,n=i.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==n;o++){let A=i[o];if(typeof A=="number"&&isNaN(A)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,A),e=!1;break}if(a!==null&&a>A){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,A,a),e=!1;break}a=A}if(r!==void 0&&JE(r))for(let o=0,A=r.length;o!==A;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ia,n=e.length-1,a=1;for(let o=1;o<n;++o){let A=!1,c=e[o],l=e[o+1];if(c!==l&&(o!==1||c!==e[0]))if(r)A=!0;else{let h=o*i,u=h-i,g=h+i;for(let f=0;f!==i;++f){let V=t[h+f];if(V!==t[u+f]||V!==t[g+f]){A=!0;break}}}if(A){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let g=0;g!==i;++g)t[u+g]=t[h+g]}++a}}if(n>0){e[a]=e[n];for(let o=n*i,A=a*i,c=0;c!==i;++c)t[A+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ni.prototype.TimeBufferType=Float32Array,ni.prototype.ValueBufferType=Float32Array,ni.prototype.DefaultInterpolation=xn;var is=class extends ni{};is.prototype.ValueTypeName="bool",is.prototype.ValueBufferType=Array,is.prototype.DefaultInterpolation=vn,is.prototype.InterpolantFactoryMethodLinear=void 0,is.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends ni{};Po.prototype.ValueTypeName="color";var Oo=class extends ni{};Oo.prototype.ValueTypeName="number";var qo=class extends Xs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=(i-t)/(r-t),c=e*o;for(let l=c+o;c!==l;c+=4)Mt.slerpFlat(n,0,a,c-o,a,c,A);return n}},gr=class extends ni{InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}};gr.prototype.ValueTypeName="quaternion",gr.prototype.DefaultInterpolation=xn,gr.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends ni{};ss.prototype.ValueTypeName="string",ss.prototype.ValueBufferType=Array,ss.prototype.DefaultInterpolation=vn,ss.prototype.InterpolantFactoryMethodLinear=void 0,ss.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends ni{};To.prototype.ValueTypeName="vector";var Ll={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},bo=class{constructor(e,t,i){let r=this,n=!1,a=0,o=0,A,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(l){o++,n===!1&&r.onStart!==void 0&&r.onStart(l,a,o),n=!0},this.itemEnd=function(l){a++,r.onProgress!==void 0&&r.onProgress(l,a,o),a===o&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return A?A(l):l},this.setURLModifier=function(l){return A=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,u=c.length;h<u;h+=2){let g=c[h],f=c[h+1];if(g.global&&(g.lastIndex=0),g.test(l))return f}return null}}},LE=new bo,Ur=class{constructor(e){this.manager=e!==void 0?e:LE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,n){i.load(e,r,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wo=class extends Ur{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let n=this,a=Ll.get(e);if(a!==void 0)return n.manager.itemStart(e),setTimeout(function(){t&&t(a),n.manager.itemEnd(e)},0),a;let o=fr("img");function A(){l(),Ll.add(e,this),t&&t(this),n.manager.itemEnd(e)}function c(h){l(),r&&r(h),n.manager.itemError(e),n.manager.itemEnd(e)}function l(){o.removeEventListener("load",A,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",A,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),n.manager.itemStart(e),o.src=e,o}};var fs=class extends Ur{constructor(e){super(e)}load(e,t,i,r){let n=new Tt,a=new Wo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){n.image=o,n.needsUpdate=!0,t!==void 0&&t(n)},i,r),n}},Ln=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Nn=class extends Ln{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},La=new ze,Nl=new y,Hl=new y,ko=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Nl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nl),Hl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hl),t.updateMatrixWorld(),La.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(La),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(La)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Rm=new ze,wm=new y,ym=new y;var jo=class extends ko{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends Ln{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new jo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ym=new ze,Um=new ze,Qm=new ze;var Gm=new y,Fm=new Mt,Km=new y,zm=new y;var Dm=new y,Pm=new Mt,Om=new y,qm=new y;var eA="\\[\\]\\.:\\/",NE=new RegExp("["+eA+"]","g"),tA="[^"+eA+"]",HE="[^"+eA.replace("\\.","")+"]",ZE=/((?:WC+[\/:])*)/.source.replace("WC",tA),XE=/(WCOD+)?/.source.replace("WCOD",HE),_E=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tA),$E=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tA),eV=new RegExp("^"+ZE+XE+_E+$E+"$"),tV=["material","materials","bones","map"],Jo=class{constructor(e,t,i){let r=i||nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,n=i.length;r!==n;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},nt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(NE,"")}static parseTrackName(e){let t=eV.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let n=i.nodeName.substring(r+1);tV.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(n){for(let a=0;a<n.length;a++){let o=n[a];if(o.name===t||o.uuid===t)return o;let A=i(o.children);if(A)return A}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,n=i.length;r!==n;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,n=i.length;r!==n;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,n=i.length;r!==n;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,n=i.length;r!==n;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,n=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(n!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}A=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=n}else a.fromArray!==void 0&&a.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(A=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nt.Composite=Jo,nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray],nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tm=new Float32Array(1);var Gr=class{constructor(e,t,i=0,r=1/0){this.ray=new ls(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Lo(e,this,i,t),i.sort(Zl),i}intersectObjects(e,t=!0,i=[]){for(let r=0,n=e.length;r<n;r++)Lo(e[r],this,i,t);return i.sort(Zl),i}};function Zl(s,e){return s.distance-e.distance}function Lo(s,e,t,i){if(s.layers.test(e.layers)&&s.raycast(e,t),i===!0){let r=s.children;for(let n=0,a=r.length;n<a;n++)Lo(r[n],e,t,!0)}}var bm=new ee;var Wm=new y,km=new y;var jm=new y;var Jm=new y,Lm=new ze,Nm=new ze;var Hm=new y,Zm=new ye,Xm=new ye;var _m=new y,$m=new y,eI=new y;var tI=new y,iI=new Vr;var sI=new kt;var rI=new y;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ki={ink:"#2260d9",paper:"#ffffff",orange:"#ffffff",storageKey:"luoxiaohei-bg-v1",presets:["#2260d9","#ff7a2e","#0a0a0a","#1c1712","#000000","#333333","#666666","#b3b3b3","#ffffff"]},Ne={cardBase:855051,cardPlastic:1842204,cardBorder:"#4a4a4a",cardBorderInner:"#1e1e1e",stackBack:3026478,stackLines:1446927,inkText:"#f2f2f2",accent:"#ffffff",muted:"#a0a0a0",footerStroke:"#9a9a9a",btnBody:854020,btnIvory:16777215,capsuleOutline:11184810,capsuleOff:1315860,capsuleDim:7829367,playRing:14474460,playTri:15592941,lateBody:1315599,lateIvory:15395562,dialRing:11644835,chatOutline:8025965,glassTintSwitch:15071215,glassTintChat:15134709,glassEdge:16774374,iridescentTube:15070703,waveBars:16777215,asciiIvory:16747571,asciiOrange:14239514,runBtnFace:16777215,runBtnSide:3815994,runBtnText:"#281608",leafGreen:7655766,hemiSky:16777215,hemiGround:1315860,dirKey:16777215,dirFill:8421504,roadA:16249577,roadB:16249577,roadRail:16774890,roadRail2:16774890,roadDash:16747571,roadEdge:16774890},$s={left:70.33*Math.PI/180,right:-70*Math.PI/180},xc={Context_Stack:{position:[5.6,4.9,12],rotation:[0,70.33,0],scale:[.9,.9,.9]},Create_Pixels:{position:[5.6,4.5,15.6],rotation:[0,70.33,0],scale:[.9,.9,.9]},Flow_Nodes:{position:[-8.712973331636235,4.574179499570203,12.09970147500083],rotation:[14.078944620803599,-64.62264794544443,12.347312887527556],scale:[1.5,1.5,1.5]},Flow_Glyph_Pad:{position:[-4.403598107486049,3.3642633629646794,12.1],rotation:[5.512460736823407,-68.48177999088571,4.501950190887588],scale:[.7,.7,.7]},Voice_Waveform:{position:[-7.7328361560086,2.1702282801242223,18.662475968854505],rotation:[13.276841165207859,-69.71107840233705,12.121877618225938],scale:[.9,.9,.9]},Iridescent_Switch:{position:[-5.642809732191281,.8295987318260057,5.418596575118163],rotation:[0,-70.00000000000003,0],scale:[.45,.45,.45]},Layered_Glass_Chat:{position:[-9.251297198933756,4.001533021747026,7.1772126160222935],rotation:[0,-70.00000000000003,0],scale:[1.1,1.1,1.1]},Ember_Level_Dial:{position:[-6.897231610135207,5.079875676021088,6.209507975195339],rotation:[0,-70.00000000000003,0],scale:[.45,.45,.45]},Ember_Chat_Bubbles:{position:[-9.613213297546048,9.791725511159763,22.077949641550113],rotation:[5.4506959706506795,-76.79037270520907,8.399869882618438],scale:[1.05,1.05,1.05]},Energy_Capsule:{position:[-6.841568896645102,4.43709651095166,2.917112770976164],rotation:[15.571367798957162,-68.55204559381384,14.72961904580446],scale:[.7499999999999999,.7499999999999999,.7499999999999999]},Glass_Play_Button:{position:[-4.753778049614156,4.130457347350418,16.265616273581884],rotation:[0,-70.04292139201903,0],scale:[1.1,1.1,1.1]},Segmented_Selector:{position:[12.938257021169095,.6664282137019435,28.224672780244127],rotation:[-12.7182840002061,72.8501234268735,1.684127438653477],scale:[1,1,1]},destination:{position:[-.18366654443182515,4.85484578356351,27.015287653663975],rotation:[0,0,0],scale:[1.85,1.85,1.85]}},$e={baseFov:54.95352,pullFov:34,nearStart:.001,nearEnd:.04,followPos:[[.41402,.03014,.18967],[.78,.03014,-.82]],followEulerA:[26.62905,127.86019,-8.83502],followEulerB:[30,150,-8.83502],pullStart:.12,pullEnd:.28,turnStart:.77,turnEnd:.85,viewShift:.6},di={dampingPer60:.95,entranceStart:.13,entranceSpan:.16,autoCompleteAt:.98,hudFadeStart:.88,coverFadeEnd:.09,roadFadeEnd:.12},iA=[.15,3.25,18.3];var ji='"Helvetica Neue",Helvetica,Arial,"Noto Sans SC","PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif',St=(s,e,t)=>Math.min(t,Math.max(e,s)),Ji=(s,e,t)=>s+(e-s)*t,gt=(s,e,t)=>{let i=St((s-e)/(t-e),0,1);return i*i*(3-2*i)},Fr=(s,e,t)=>{let i=St((s-e)/(t-e),0,1);return i*i*i*(i*(i*6-15)+10)},Bc=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,Mc=(s,e)=>1-Math.pow(e,s*60);function er(s,e,t){let i=-s/2,r=-e/2,n=new Ai;return n.moveTo(i+t,r),n.lineTo(i+s-t,r),n.quadraticCurveTo(i+s,r,i+s,r+t),n.lineTo(i+s,r+e-t),n.quadraticCurveTo(i+s,r+e,i+s-t,r+e),n.lineTo(i+t,r+e),n.quadraticCurveTo(i,r+e,i,r+e-t),n.lineTo(i,r+t),n.quadraticCurveTo(i,r,i+t,r),n}function iV(s){s.computeBoundingBox();let e=s.boundingBox,t=s.attributes.position,i=s.attributes.uv,r=e.max.x-e.min.x,n=e.max.y-e.min.y;for(let a=0;a<i.count;a++)i.setXY(a,(t.getX(a)-e.min.x)/r,(t.getY(a)-e.min.y)/n);return i.needsUpdate=!0,s}function wi(s,e,t,i=2,r=16,n=!1){let a=new yr(s,{depth:e,bevelEnabled:t>0,bevelSize:t,bevelThickness:t,bevelSegments:i,curveSegments:r,steps:1});return n?iV(a):a}function Pt(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function jt(s,e=8){let t=new Pn(s);return t.colorSpace=st,t.anisotropy=e,t}function Sc(s){let e=s>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}var $n={};function ea(s){if($n[s])return $n[s];let[e,t]=Pt(512,512);t.fillStyle=s==="dark"?"#161616":s==="ivory"?"#ededed":s==="orange"?"#ff7a2e":"#ffffff",t.fillRect(0,0,512,512);let i=s==="ivory"?11:10;for(let r=0;r<512;r+=i)for(let n=0;n<512;n+=i){let a=.5+.5*Math.sin(n*.007+r*.009-1.1),o=gt(a,.24,.83);if(s==="dark"){t.fillStyle="#4a4a4a";let A=.55+o*3.9;t.beginPath(),t.arc(n+i/2,r+i/2,A,0,Math.PI*2),t.fill(),t.strokeStyle="#ffffff14",t.lineWidth=.65,t.strokeRect(n+.7,r+.7,i-1.4,i-1.4)}else if(s==="ivory"){if(t.strokeStyle="#ffffff70",t.lineWidth=.85,t.strokeRect(n+.6,r+.6,i-1.2,i-1.2),a>.66){t.fillStyle="#ffffffd9";let A=1.2+(1-o)*3;t.fillRect(n+A,r+A,i-2*A,i-2*A)}}else{t.fillStyle="#e0e0e0";let A=.55+o*3.9;t.beginPath(),t.arc(n+i/2,r+i/2,A,0,Math.PI*2),t.fill(),t.strokeStyle="#5555552b",t.lineWidth=.65,t.strokeRect(n+.7,r+.7,i-1.4,i-1.4)}}return $n[s]=jt(e),$n[s]}function Rc(s,e,t,i="#f2f2f2"){let[r,n]=Pt(768,128);n.fillStyle=i,n.font=`300 60px ${ji}`,n.textAlign="center",n.textBaseline="middle",n.fillText(s,384,64);let a=new Je(new ht(e,t),new De({map:jt(r),transparent:!0,depthWrite:!1,toneMapped:!1}));return a.rotation.y=Math.PI,a.layers.set(2),a.renderOrder=30,a}function Kr(s,e,t,i){let r=new Je(new ht(s,e),new De);return r.rotation.y=Math.PI,r.position.z=t,r.layers.set(3),r.userData.action=i,r}function yi(s,e){let t=new Je(s,e);return t.layers.set(1),t}var sA={};function zr(){return sA.plastic||(sA={plastic:new li({color:Ne.cardPlastic,roughness:.45,metalness:.45}),body:new ci({color:Ne.btnBody,roughness:.14,metalness:.32,clearcoat:1}),lateBody:new li({color:Ne.lateBody,metalness:.25,roughness:.32}),ivory:new De({color:Ne.btnIvory,toneMapped:!1}),ivoryStd:new De({color:Ne.lateIvory,toneMapped:!1}),dim:new De({color:Ne.capsuleDim,toneMapped:!1}),off:new De({color:Ne.capsuleOff,toneMapped:!1}),orangeDot:new De({map:ea("orange"),toneMapped:!1}),darkDot:new De({map:ea("dark"),toneMapped:!1}),orangeStd:new li({map:ea("orange"),roughness:.34,metalness:.12}),ivoryDot:new De({map:ea("ivory"),toneMapped:!1}),outline:new De({color:Ne.capsuleOutline,toneMapped:!1})}),sA}function Dr(s,e,t=.012,i=128){let r=s.getPoints(100).map(a=>new y(a.x,a.y,e));r.push(r[0].clone());let n=new Br(r,!0);return new Yr(n,i,t,8,!0)}function wc(){let s={progress:0,target:0,max:1,snap:null,completed:!1,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches},e=()=>{s.snap=null};function t(){s.max=Math.max(1,document.documentElement.scrollHeight-innerHeight)}function i(){s.target=St(scrollY/s.max,0,1)}function r(o,A=1500){if(s.reduce){scrollTo(0,o==="max"?s.max:o);return}s.snap={start:performance.now(),from:scrollY,to:o==="max"?s.max:o,duration:A}}function n(o,A){if(s.snap){let l=St((A-s.snap.start)/s.snap.duration,0,1);scrollTo(0,s.snap.from+(s.snap.to-s.snap.from)*Bc(l)),l===1&&(s.snap=null)}let c=s.reduce?1:Mc(o,di.dampingPer60);return s.progress+=(s.target-s.progress)*c,Math.abs(s.progress-s.target)<5e-5&&(s.progress=s.target),s.target>=di.autoCompleteAt&&!s.completed&&!s.snap&&(s.completed=!0,r("max",2200)),s.target<di.autoCompleteAt&&!s.snap&&(s.completed=!1),s.progress}function a(){s.progress=s.target=0,s.snap=null,s.completed=!1,scrollTo({left:0,top:0,behavior:"instant"})}return t(),i(),addEventListener("scroll",i,{passive:!0}),addEventListener("resize",t),addEventListener("wheel",e,{passive:!0}),addEventListener("touchstart",e,{passive:!0}),addEventListener("keydown",e),addEventListener("pageshow",a),{state:s,measure:t,snapTo:r,cancelSnap:e,update:n,reset:a}}var Yi=Math.PI/180;function yc(){let s=new Qt($e.baseFov,innerWidth/innerHeight,$e.nearStart,1e3);s.userData.baseFov=$e.baseFov;let e=new Mt().setFromEuler(new cs($e.followEulerA[0]*Yi,$e.followEulerA[1]*Yi,$e.followEulerA[2]*Yi,"YXZ")),t=new Mt().setFromEuler(new cs($e.followEulerB[0]*Yi,$e.followEulerB[1]*Yi,$e.followEulerB[2]*Yi,"YXZ")),i=new y,r=new Mt,n=new Qt,a=new y,o=new Mt,A=new y,c=new y,l=new Mt,h=new y,u={x:0,y:0,tx:0,ty:0},g=(d,p)=>Math.max(-1,Math.min(1,d/p*2-1));addEventListener("pointermove",d=>{u.tx=g(d.clientX,innerWidth),u.ty=g(d.clientY,innerHeight)},{passive:!0});let f=()=>{u.tx=u.ty=0};document.addEventListener("mouseleave",f),addEventListener("blur",f);let V={camera:s,phase:"rear-low-follow",update(d,p,m,E=1/60,I=!1){let w=Fr(d,$e.pullStart,$e.pullEnd),M=Fr(d,$e.turnStart,$e.turnEnd);i.set(Ji($e.followPos[0][0],$e.followPos[1][0],w),$e.followPos[0][1],p+Ji($e.followPos[0][2],$e.followPos[1][2],w)),r.copy(e).slerp(t,w);let B=Ji(Ji($e.baseFov,$e.pullFov,w),$e.baseFov,M),Y=Math.max(1,16/9/s.aspect),C=s.aspect<1?Math.min(2.1,Math.pow(Y,.65)):Y;if(B=Math.min(100,2*Math.atan(Math.tan(B*Yi/2)*C)/Yi),Math.abs(s.fov-B)>1e-7&&(s.fov=B,s.updateProjectionMatrix()),m){m.updateWorldMatrix(!0,!1),m.getWorldScale(c),m.getWorldQuaternion(l),A.set(0,.32,-.08).applyMatrix4(m.matrixWorld);let N=Math.tan(s.fov*Yi/2),G=Math.max(5.6*c.x/(2*N*s.aspect*.82),2.4*c.y/(2*N*.62));h.set(.1*c.x,.16*c.y,-G).applyQuaternion(l),a.copy(A).add(h),n.position.copy(a),n.up.set(0,1,0).applyQuaternion(l),n.lookAt(A),o.copy(n.quaternion)}else a.copy(i),o.copy(r);let x=(s.aspect<1?.08:$e.viewShift)*w*(1-M);x>1e-9?s.setViewOffset(s.aspect*1e3,1e3,0,x*1e3,s.aspect*1e3,1e3):s.view&&s.view.enabled&&s.clearViewOffset(),s.position.copy(i).lerp(a,M),s.quaternion.copy(r).slerp(o,M);let F=I||innerWidth<768?0:(.35+.65*Fr(d,0,.3))*(1-Fr(d,.74,.82));if(F<1e-6)u.x=u.y=0;else{let N=1-Math.pow(.94,E*60);u.x+=(u.tx*F-u.x)*N,u.y+=(u.ty*F-u.y)*N}s.position.x+=u.x*.12,s.position.y+=u.y*.06,s.rotateY(-u.x*.012),s.rotateX(-u.y*.006);let K=Ji($e.nearStart,$e.nearEnd,gt(d,.1,.14));return s.near!==K&&(s.near=K,s.updateProjectionMatrix()),V.phase=d<$e.turnStart?"rear-low-follow":d<$e.turnEnd?"fly-to-kimi":"kimi",V.phase},resize(){s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix()}};return V}var Pr=[-.681,-.56,-.439,-.318,-.197,-.076,.045,.166,.287,.408,.529,.65,.771,.892,1.013,1.134,1.255,1.376,1.497,1.618,1.739,1.86,1.981,2.102,2.223,2.344,2.465,2.586,2.707,2.828,2.949,3.07,3.191,3.312,3.433,3.554,3.675,3.796,3.917,4.038,4.159,4.28,4.401,4.522,4.643,4.764,4.885,5.006,5.127,5.248,5.369,5.49,5.611,5.732,5.853,5.974,6.095,6.216,6.337,6.458,6.579,6.7,6.821,6.942,7.063,7.184,7.305,7.426,7.547,7.668,7.789,7.91,8.031,8.152,8.273,8.394,8.515,8.636,8.757,8.878,8.999,9.12,9.241,9.362,9.483,9.604,9.725,9.846,9.967,10.088,10.209,10.33,10.451,10.572,10.693,10.814,10.935,11.056,11.177,11.298,11.419,11.54,11.661,11.782,11.903];var Yc="assets/d9ff7c032a.png";var Uc="assets/658bb53f67.png";var Qc=4.333333492279053,sV=-.02,rV=.41955,nV=.36,ta=4,rA=3,Gc=12;function Fc(s){let e=new He;e.name="luoxiaohei-original-animation",e.scale.setScalar(nV),s.add(e);let t=new fs().load(Yc);t.colorSpace=st,t.magFilter=lt,t.minFilter=lt,t.generateMipmaps=!1,t.anisotropy=8,t.repeat.set(1/ta,1/rA),t.offset.set(0,1-1/rA);let i=new De({map:t,transparent:!0,alphaTest:.015,depthWrite:!1,side:It,toneMapped:!1}),r=new ht(1.05,1.05),n=new Je(r,i);n.position.set(0,.54,0),n.frustumCulled=!1,e.add(n);let a=new fs().load(Uc);a.colorSpace=st,a.magFilter=lt,a.minFilter=lt,a.generateMipmaps=!1,a.anisotropy=8;let o=new De({map:a,transparent:!0,depthWrite:!1,side:It,toneMapped:!1}),A=new Je(r,o);A.position.set(0,.54,.002),A.frustumCulled=!1,e.add(A);function c(u){let g=0;for(;g<Pr.length-2&&(g+1)/24<u;)g++;let f=Math.min(1,Math.max(0,(u-g/24)*24));return Pr[g]+(Pr[g+1]-Pr[g])*f}let l=-1,h={root:e,fov:54.95352,frameCount:Gc,rootZ:0,update(u){let g=Math.min(u*Qc,Qc-1e-5);h.rootZ=c(g),e.position.set(0,sV,h.rootZ+rV);let f=Math.floor(performance.now()/100)%Gc;if(f!==l){l=f;let d=f%ta,p=Math.floor(f/ta);t.offset.set(d/ta,1-(p+1)/rA)}let V=gt(u,.018,.06);return i.opacity=V,o.opacity=1-V,n.visible=V>.001,A.visible=V<.999,gt(u,0,di.roadFadeEnd)},face(u){n.quaternion.copy(u.quaternion),A.quaternion.copy(u.quaternion)},get group(){return e}};return h}function Kc(s){let e=new He;e.name="WEB_Road_ThreeJS";let t={a:new De({color:Ne.roadA,transparent:!0}),b:new De({color:Ne.roadB,transparent:!0}),rail:new De({color:Ne.roadRail,transparent:!0}),rail2:new De({color:Ne.roadRail2,transparent:!0}),dash:new De({color:Ne.roadDash,transparent:!0,opacity:.88}),edge:new De({color:Ne.roadEdge,transparent:!0,opacity:.55})},i=[[t.a,.17],[t.b,.11],[t.rail,.34],[t.rail2,.22],[t.dash,.88],[t.edge,.3]],r=-26,n=8,a=5.2,o=5,A=(l,h,u)=>new Xt(l,h,u),c=(l,h,u,g,f,V)=>{let d=new Je(l,h);return d.position.set(u,g,f),V&&(d.renderOrder=V),e.add(d),d};for(let l=0;l<7;l++){let h=r+l*o,u=Math.min(h+o+.02,n);c(A(a,u-h,.052),l%2?t.b:t.a,0,(h+u)*.5,.026,1)}for(let l of[-1,1]){let h=l*(a*.5+.32);c(A(.34,n-r,.036),t.rail,h,(r+n)*.5,.018),c(A(.16,n-r,.12),t.rail2,h+l*.25,(r+n)*.5,.075)}for(let l=0;l<18;l++)c(A(.115,.82,.003),t.dash,0,r+l*1.9+.25,.0535,3);for(let l of[-1,1]){c(A(.055,n-r,.003),t.edge,l*(a*.5-.12),(r+n)*.5,.0535,3);for(let h=0;h<17;h++)c(A(.16,.11,.003),t.dash,l*(a*.5+.22),r+h*2+.35,.0535,3)}return e.rotation.x=-Math.PI/2,e.position.y=-.094,s.add(e),{group:e,update(l){if(e.visible=l>.001,!!e.visible)for(let[h,u]of i)h.opacity=u*l}}}var zc=4.5,aV=.238,oV=-.11,AV=.27;async function Dc(s){await Promise.all([document.fonts.load('900 100px "Noto Sans SC"').catch(()=>null),document.fonts.load("300 48px PlexMono").catch(()=>null)]);let e=["\u7F57\u5C0F","\u9ED1"],[t,i]=Pt(1,1);i.font='900 768px "Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif';let r=e.map(M=>i.measureText(M)),n=Math.max(...r.map(M=>M.actualBoundingBoxAscent)),a=Math.max(...r.map(M=>M.actualBoundingBoxDescent)),o=16-Math.max(...r.map(M=>M.actualBoundingBoxLeft)),A=Math.ceil(n*1.08),c=Math.ceil(r[0].width*AV),l=Math.ceil(Math.max(...r.map(M=>M.actualBoundingBoxRight))),h="\u5996\u7CBE\u4E4B\u5730 \xB7 \u4F1A\u9986\u6863\u6848",u=48,g=Math.ceil(n*.14),f=Math.ceil(u*1.4);t.width=o+l+c+32,t.height=f+g+A*2-44+96;let V=f+g;i.font='900 768px "Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif',i.fillStyle="#fff",e.forEach((M,B)=>i.fillText(M,o+(B===1?c:0),16+n+V+A*B));let[d,p]=Pt(t.width,t.height);p.drawImage(t,0,0),p.globalCompositeOperation="source-in",p.fillStyle="#ffffff",p.fillRect(0,0,d.width,d.height),p.globalCompositeOperation="source-atop",p.fillStyle="#8a8a8a";let m=24;for(let M=12,B=0;M<d.height;M+=m,B++)if(!(M<V-m))for(let Y=12+B%2*m*.5;Y<d.width;Y+=m){let C=St(((M-V)%A/A-.16)/.84+Math.sin(Y/d.width*8)*.06,0,1),x=m*(.065+.41*gt(C,0,1));p.beginPath(),p.arc(Y,M,x,0,Math.PI*2),p.fill()}p.globalCompositeOperation="source-over",p.font=`500 ${u}px "Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif`;try{p.letterSpacing=`${Math.round(u*.16)}px`}catch{}p.fillStyle="#ffffff",p.fillText(h,o,f*.78);let E=jt(d),I=new Je(new ht(1,1),new De({map:E,transparent:!0,depthWrite:!1,toneMapped:!1}));I.name="Cheetah_Cover_Title",I.frustumCulled=!1,s.add(I);let w=new y;return{mesh:I,update(M,B){let Y=I.material;if(Y.opacity=1-St(M/.09,0,1),I.visible=Y.opacity>0,!I.visible)return;let C=2*zc*Math.tan(cc.degToRad(B.fov)/2),x=C*B.aspect,F=St(20,innerWidth*.022,44),K=St(innerWidth*aV,320,820)*(d.width/l),N=x*K/innerWidth,G=N*d.height/d.width;w.set(-x*.5+x*F/innerWidth+N*.5+B.projectionMatrix.elements[8]*x*.5,C*oV,-zc).applyQuaternion(B.quaternion),I.position.copy(B.position).add(w),I.quaternion.copy(B.quaternion),I.scale.set(N,G,1)}}}var lV=`
varying vec3 vNormalV;
varying vec3 vViewDir;
varying vec3 vPosLocal;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormalV = normalize(normalMatrix * normal);
  vViewDir = normalize(-mv.xyz);
  vPosLocal = position;
  gl_Position = projectionMatrix * mv;
}`,cV=`
uniform sampler2D uFrame;
uniform vec2 uSize;
uniform vec3 uTint;
uniform float uFrost;
uniform float uPhase;
varying vec3 vNormalV;
varying vec3 vViewDir;
varying vec3 vPosLocal;

float hash21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main() {
  vec3 N = normalize(vNormalV);
  vec3 V = normalize(vViewDir);
  float facing = abs(dot(N, V));
  float rim = pow(1.0 - facing, 2.2);

  vec2 screenUV = gl_FragCoord.xy / uSize;
  vec2 gUV = vPosLocal.xy * 160.0;
  vec2 cell = floor(gUV);
  vec2 fr = fract(gUV);
  fr = fr * fr * (3.0 - 2.0 * fr);
  float grain = mix(
    mix(hash21(cell), hash21(cell + vec2(1.0, 0.0)), fr.x),
    mix(hash21(cell + vec2(0.0, 1.0)), hash21(cell + vec2(1.0, 1.0)), fr.x),
    fr.y);
  float footprint = max(length(dFdx(gUV)), length(dFdy(gUV)));
  grain = mix(grain, 0.5, smoothstep(0.5, 2.0, footprint));

  vec2 bend = N.xy * (0.006 + 0.004 * rim);
  vec2 q = clamp(screenUV + bend + vec2(grain - 0.5) * uFrost * 0.001, vec2(0.003), vec2(0.997));
  vec2 blur = vec2(1.6 + uFrost * 3.5) / uSize;

  vec3 behind = texture2D(uFrame, q).rgb * 0.36;
  behind += (texture2D(uFrame, q + vec2(blur.x, 0.0)).rgb
           + texture2D(uFrame, q - vec2(blur.x, 0.0)).rgb
           + texture2D(uFrame, q + vec2(0.0, blur.y)).rgb
           + texture2D(uFrame, q - vec2(0.0, blur.y)).rgb) * 0.16;

  vec3 rainbow = 0.5 + 0.5 * cos(6.28318 * (N.x * 0.32 + N.y * 0.48 + uPhase * 0.025 + vec3(0.0, 0.33, 0.67)));
  float gleam = pow(max(dot(reflect(-normalize(vec3(-0.45, 0.8, 1.0)), N), V), 0.0), 36.0);
  float edge = pow(1.0 - facing, 6.0);

  vec3 col = mix(behind, uTint, 0.08 + uFrost * 0.50)
           + rainbow * rim * 0.48
           + vec3(gleam * 0.5 + edge * 0.55)
           + vec3((grain - 0.5) * uFrost * 0.035);
  float alpha = clamp(0.15 + uFrost * 0.44 + rim * 0.75 + gleam * 0.22, 0.12, 0.95);
  gl_FragColor = vec4(col, alpha);
}`;function Pc(){let s=new Ai;return s.moveTo(-.95,-.64),s.lineTo(.05,-.64),s.lineTo(.3,-.94),s.quadraticCurveTo(.36,-.99,.43,-.88),s.lineTo(.6,-.64),s.lineTo(.95,-.64),s.quadraticCurveTo(1.3,-.64,1.3,-.32),s.lineTo(1.3,.35),s.quadraticCurveTo(1.3,.68,.96,.68),s.lineTo(-.96,.68),s.quadraticCurveTo(-1.3,.68,-1.3,.35),s.lineTo(-1.3,-.32),s.quadraticCurveTo(-1.3,-.64,-.95,-.64),s}function Oc(s,e){let t=new He;t.name="Glass_UI_Collection",s.add(t);let i=zr(),r=[],n=[],a=new ee,o=null;function A(E,I){let w=new oi({uniforms:{uFrame:{value:null},uSize:{value:a},uTint:{value:new ye(I)},uFrost:{value:E},uPhase:{value:0}},vertexShader:lV,fragmentShader:cV,transparent:!0,depthWrite:!1,side:pi});return n.push(w),w}function c(){if(e.getDrawingBufferSize(a),!(o&&o.image.width===a.x&&o.image.height===a.y)){o?.dispose(),o=new Dn(a.x,a.y),o.minFilter=lt,o.magFilter=lt;for(let E of n)E.uniforms.uFrame.value=o}}c();let l=new He;l.name="Iridescent_Switch",l.rotation.y=$s.right;let h=!0,u;{let E=er(3.12,1.45,.7),I=new Je(wi(E,.15,.06,4,36,!0),A(.04,Ne.glassTintSwitch));I.layers.set(2),I.position.z=-.05,l.add(I),l.add(yi(Dr(E,-.08,.035,128),new ci({color:Ne.glassEdge,roughness:.26,metalness:.4,clearcoat:1})));let[w,M]=Pt(512,512),B=M.createLinearGradient(0,0,512,512);B.addColorStop(0,"#ffffff"),B.addColorStop(.5,"#d8d8d8"),B.addColorStop(1,"#8a8a8a"),M.fillStyle=B,M.fillRect(0,0,512,512);let Y=Sc(1862);for(let F=0;F<2600;F++)M.fillStyle=F%4?"#55555548":"#ffffff94",M.beginPath(),M.arc(Y()*512,Y()*512,.8+Y()*2.5,0,7),M.fill();M.strokeStyle="#ffffff80",M.lineWidth=.8;for(let F=0;F<=512;F+=12)M.beginPath(),M.moveTo(F,0),M.lineTo(F,512),M.moveTo(0,F),M.lineTo(512,F),M.stroke();u=yi(new Wi(.37,.17,24,72),new ci({map:jt(w),roughness:.4,clearcoat:.6,metalness:.05})),u.position.set(-.82,0,-.2),l.add(u);let C=Rc("\u52A8 / \u9759",1.5,.17,"#f2f2f2");C.position.set(0,-.99,-.16),l.add(C);let x=Kr(3.24,1.6,-.6,"toggle");l.add(x),r.push(x)}let g=new He;g.name="Layered_Glass_Chat",g.rotation.y=$s.right;let f=0,V,d,p=[];{let E=Pc(),I=yi(wi(E,.22,.09,4,36,!0),[i.orangeStd,new ci({color:Ne.glassEdge,roughness:.26,metalness:.4,clearcoat:1})]);I.position.set(0,-.27,.18),g.add(I),V=new Je(wi(E,.09,.055,4,36,!0),A(.4,Ne.glassTintChat)),V.layers.set(2),V.position.set(0,.2,-.24),g.add(V);let w=Pc(),M=Dr(w,0,.023,128);M.translate(0,.2,-.29),d=yi(M,new ci({color:Ne.iridescentTube,roughness:.17,metalness:.18,clearcoat:1,iridescence:1,iridescenceIOR:1.4})),g.add(d);for(let B=0;B<3;B++){let Y=yi(new ds(.105,20,12),i.orangeStd);Y.position.set((B-1)*.4,.26,-.38),g.add(Y),p.push(Y)}}let m=0;return{root:t,hitAreas:r,resize:c,capture(){e.copyFramebufferToTexture(new ee(0,0),o)},update(E,I,w){let M=Math.min(.1,(I-m)/1e3||0);m=I,l.scale.setScalar(1.05),g.scale.setScalar(1.05);let B=h?-.82:.82;u.position.x+=(B-u.position.x)*(1-Math.exp(-M*12)),f=Math.max(0,f-M*3),V.position.z=-.24+f*.18,d.position.z=f*.18,p.forEach((Y,C)=>{let x=w?0:Math.max(0,Math.sin(I*.0038-C*.65))*.05;Y.position.y=.26+x-f*.04,Y.position.z=-.38+f*.18});for(let Y of n)Y.uniforms.uPhase.value=E*8},interact(E){let I=E.object.userData.action;return I==="toggle"?h=!h:I==="chat"&&(f=1),I},get state(){return{switchOn:h}}}}function Tc(s,e=!1){let t=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),r=new Set(Object.keys(s[0].morphAttributes)),n={},a={},o=s[0].morphTargetsRelative,A=new ct,c=0;for(let l=0;l<s.length;++l){let h=s[l],u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;n[g]===void 0&&(n[g]=[]),n[g].push(h.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g])}if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;A.addGroup(c,g,l),c+=g}}if(t){let l=0,h=[];for(let u=0;u<s.length;++u){let g=s[u].index;for(let f=0;f<g.count;++f)h.push(g.getX(f)+l);l+=s[u].attributes.position.count}A.setIndex(h)}for(let l in n){let h=qc(n[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;A.setAttribute(l,h)}for(let l in a){let h=a[l][0].length;if(h===0)break;A.morphAttributes=A.morphAttributes||{},A.morphAttributes[l]=[];for(let u=0;u<h;++u){let g=[];for(let V=0;V<a[l].length;++V)g.push(a[l][V][u]);let f=qc(g);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;A.morphAttributes[l].push(f)}}return A}function qc(s){let e,t,i,r=-1,n=0;for(let c=0;c<s.length;++c){let l=s[c];if(l.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=l.gpuType),r!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=l.array.length}let a=new e(n),o=0;for(let c=0;c<s.length;++c)a.set(s[c].array,o),o+=s[c].array.length;let A=new Dt(a,t,i);return r!==void 0&&(A.gpuType=r),A}var bc=212,Wc=72,hV=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];function uV(s){let e=[],t=(c,l,h=0,u=0,g=0)=>{let f=new Xt(c,l,.18);g&&f.rotateZ(g),f.translate(h,u,0),e.push(f)};s==="#"?(t(.27,.96,-.22),t(.27,.96,.22),t(.96,.24,0,-.21),t(.96,.24,0,.21)):s==="+"?(t(.32,.96),t(.96,.32)):s==="X"&&(t(.26,1.13,0,0,Math.PI/4),t(.26,1.13,0,0,-Math.PI/4));let i=Tc(e);e.forEach(c=>c.dispose());let r=i.attributes.normal,n=i.index,a=[],o=[];for(let c=0;c<n.count;c+=3){let l=n.getX(c);(r.getZ(l)<-.5?a:o).push(n.getX(c),n.getX(c+1),n.getX(c+2))}let A=i.clone();return A.setIndex(a),i.setIndex(o),{front:A,side:i}}function gV(){let[t,i]=Pt(2332,792),[r,n]=Pt(2332,792),a=["\u7F57","\u5C0F","\u9ED1","\u6218","\u8BB0"],o=[-.062,.042,-.036,.055,-.05],A=[10,-16,4,-11,12],c=[1,.95,1.05,.97,1.02];a.forEach((u,g)=>{[i,n].forEach((f,V)=>{f.save(),f.translate(232+g*449,414+A[g]),f.rotate(o[g]),f.scale(c[g],c[g]),f.font=`900 432px ${ji}`,f.textAlign="center",f.textBaseline="middle",V===0&&(f.lineJoin="round",f.lineWidth=46,f.strokeStyle="#1b1512",f.strokeText(u,0,0)),f.fillStyle="#ffffff",f.fillText(u,0,0),f.restore()})});let l=n.getImageData(0,0,2332,792).data,h=[[],[],[]];for(let u=0;u<Wc;u++)for(let g=0;g<bc;g++){let f=((u*11+5)*2332+g*11+5)*4;if(l[f+3]>80){let V=l[f],d=l[f+1],p=l[f+2];h[(g*7+u*3)%3].push({x:(105.5-g)*.0275,y:1.44-u*.0335,row:u,col:g,leaf:d-p>30&&V<d+20?1:0})}}return{cells:h,canvas:t}}function pV(){let s=new He;s.name="Sculptural_ASCII_ORANGE";let e=["#","+","X"].map(uV),t=gV(),i=t.cells,r=t.canvas,n=new De({color:16777215,toneMapped:!1}),a=new li({color:"#efe1c6",roughness:.5,metalness:.04}),o=["Hash","Plus","X"],A=i.map((j,P)=>{let b=new vr(e[P].front,n,j.length),L=new vr(e[P].side,a,j.length);return b.name="ASCII_"+o[P],L.name=b.name+"_Depth",b.frustumCulled=L.frustumCulled=!1,s.add(b,L),{front:b,side:L,cellList:j,index:P}}),c=new He,l=[];{let j=new Je(wi(er(2.86,.52,.26),.13,.025,3,28),[new De({color:Ne.runBtnFace,toneMapped:!1}),new li({color:Ne.runBtnSide,roughness:.35,metalness:.25})]);j.position.set(0,-1.45,-.12),c.add(j);let[P,b]=Pt(960,128);b.fillStyle=Ne.runBtnText,b.font=`300 57px ${ji}`,b.fillText("\u7F57\u5C0F\u9ED1\u6218\u8BB0",32,87),b.font=`300 80px ${ji}`,b.fillText("\u2197",862,91);let L=new Je(new ht(2.55,.29),new De({map:jt(P),transparent:!0,depthWrite:!1,toneMapped:!1}));L.rotation.y=Math.PI,L.position.set(0,-1.45,-.18),c.add(L),c.traverse(H=>{if(H.isMesh)for(let he of Array.isArray(H.material)?H.material:[H.material])he.transparent=!0,l.push(he)})}let h=new Je(new ht(bc*.0275,Wc*.0335),new De({map:jt(r),transparent:!0,depthWrite:!1,toneMapped:!1,side:It}));h.name="Wordmark_Fill",h.frustumCulled=!1,h.rotation.y=Math.PI,h.position.set(0,.234,.02),s.add(h);let[u,g]=Pt(2048,192);g.clearRect(0,0,2048,192),g.fillStyle="#fdf6e6",g.textAlign="left",g.textBaseline="middle",g.font='500 58px "Times New Roman",Georgia,"Songti SC",serif';let f="THE LEGEND OF LUOXIAOHEI",V=[...f].map(j=>g.measureText(j).width+13),p=(2048-(V.reduce((j,P)=>j+P,0)-13))/2;[...f].forEach((j,P)=>{g.fillText(j,p,102),p+=V[P]});let m=new Je(new ht(4.95,.47),new De({map:jt(u),transparent:!0,depthWrite:!1,toneMapped:!1,side:It}));m.name="Wordmark_Subtitle",m.frustumCulled=!1,m.rotation.y=Math.PI,m.position.set(0,-.95,-.22),s.add(m);let E=new Je(new ht(6,4.2),new De({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}));E.name="ASCII_Interaction",E.position.z=-.4,E.rotation.y=Math.PI,s.add(E);let I=new ye("#fffaf1"),w=new ye("#f4e6cb"),M=new ye(Ne.leafGreen),B=new ye,Y=new ze,C=new y,x=new y(.0272,.033,1),F=new Mt,K=0,N=null,G=-1,D=!0;function J(j){for(let P of A){let b=e[(P.index+K)%3];P.front.geometry=b.front,P.side.geometry=b.side,P.cellList.forEach((L,H)=>{let he=N?Math.max(0,1-Math.hypot(L.x-N.x,L.y-N.y)/.8):0;C.set(L.x,L.y,-.08-he*.14),Y.compose(C,F,x),P.front.setMatrixAt(H,Y),P.side.setMatrixAt(H,Y);let W=1-gt(L.row/35*.75+L.col/105*.3+K*.04,.42,.72)*.9,$=(hV[L.row%4][L.col%4]+.5)/16;B.copy(L.leaf?M:W>$?I:w).lerp(L.leaf?M:I,he*.65),P.front.setColorAt(H,B),P.side.setColorAt(H,B)}),P.front.instanceMatrix.needsUpdate=!0,P.side.instanceMatrix.needsUpdate=!0,P.front.instanceColor&&(P.front.instanceColor.needsUpdate=!0),P.side.instanceColor&&(P.side.instanceColor.needsUpdate=!0)}}return{group:s,surface:E,update(j){let P=1-gt(j,.93,.985);c.visible=P>0;for(let H of l)H.opacity=P;let b=gt(j,.7,.8);s.scale.setScalar(.93+.07*b);for(let H of A)H.front.visible=H.side.visible=b>.002;m.visible=b>.002,h.visible=b>.002;let L=Math.round(j*160);(L!==G||D)&&(G=L,D=!1,J(j))},hit(j){if(!j)return null;let P=(j.x-.5)*6,b=(j.y-.5)*4.2;return P>-1.48&&P<1.48&&b>-1.74&&b<-1.16&&c.visible?"enter":P>-2.96&&P<2.96&&b>-.94&&b<1.55?"cycle":null},interact(){K=(K+1)%3,D=!0},setPointer(j){let P=j?{x:(.5-j.x)*6,y:(j.y-.5)*4.2}:null;(P===null!=(N===null)||P&&N&&Math.hypot(P.x-N.x,P.y-N.y)>.025)&&(N=P,D=!0)},get state(){return{mode:K,glyphs:A.reduce((j,P)=>j+P.cellList.length,0)}}}}function kc(s){let e=new He;e.name="ASCII_Destination",e.position.set(...iA);let t=pV();e.add(t.group),e.traverse(A=>{A.isMesh&&A.layers.set(1),A.isInstancedMesh&&A.layers.enable(5)}),e.traverse(A=>{(A.name==="Wordmark_Subtitle"||A.name==="Wordmark_Fill")&&A.layers.enable(5)});let i=new He;i.name="UI_Lighting";let r=new y(...iA),n=new Nn(Ne.hemiSky,Ne.hemiGround,2.1);n.layers.set(1),i.add(n);let a=new Qr(Ne.dirKey,3.1);a.position.set(-4,9,10),a.target.position.copy(r),a.layers.set(1),i.add(a,a.target);let o=new Qr(Ne.dirFill,1.8);return o.position.set(5,7,22),o.target.position.copy(r),o.layers.set(1),i.add(o,o.target),i.traverse(A=>{A.isLight&&A.layers.enable(5)}),s.add(e,i),{root:e,lights:i,control:t,group:t.group,update(A){t.update(A)}}}function nA(s,e,t){let i=t*e,r=i*(1-Math.abs(s/60%2-1)),n=t-i,[a,o,A]=s<60?[i,r,0]:s<120?[r,i,0]:s<180?[0,i,r]:s<240?[0,r,i]:s<300?[r,0,i]:[i,0,r];return[a+n,o+n,A+n].map(c=>Math.round(c*255))}var dV=(s,e,t)=>"#"+[s,e,t].map(i=>i.toString(16).padStart(2,"0")).join("");function fV(s){let e=parseInt(s.slice(1),16),t=(e>>16&255)/255,i=(e>>8&255)/255,r=(e&255)/255,n=Math.max(t,i,r),a=Math.min(t,i,r),o=n-a,A=0;return o&&(n===t?A=60*((i-r)/o%6):n===i?A=60*((r-t)/o+2):A=60*((t-i)/o+4)),A<0&&(A+=360),{h:A,s:n?o/n:0,v:n}}function EV(s){let e=document.createElement("div");e.id="bg-editor",e.innerHTML=`
    <button class="bg-toggle">\u80CC\u666F\u8272</button>
    <div class="bg-panel">
      <canvas class="sv" width="182" height="132"></canvas>
      <canvas class="hue" width="182" height="12"></canvas>
      <div class="row"><span class="chip"></span><input class="hex" spellcheck="false" maxlength="7"></div>
      <div class="dots"></div>
      <button class="reset">\u91CD\u7F6E</button>
    </div>`,document.body.appendChild(e);let t=e.querySelector(".bg-panel"),i=e.querySelector(".sv"),r=i.getContext("2d"),n=e.querySelector(".hue"),a=n.getContext("2d"),o=e.querySelector(".chip"),A=e.querySelector(".hex"),c=e.querySelector(".dots"),l={h:18,s:1,v:1},h=()=>{let p=a.createLinearGradient(0,0,n.width,0);for(let m=0;m<=6;m++){let[E,I,w]=nA(m*60,1,1);p.addColorStop(m/6,`rgb(${E},${I},${w})`)}a.fillStyle=p,a.fillRect(0,0,n.width,n.height),a.fillStyle="#fff",a.fillRect(Math.round(l.h/360*(n.width-3)),0,3,n.height)},u=()=>{let[p,m,E]=nA(l.h,1,1);r.fillStyle=`rgb(${p},${m},${E})`,r.fillRect(0,0,i.width,i.height);let I=r.createLinearGradient(0,0,i.width,0);I.addColorStop(0,"#fff"),I.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=I,r.fillRect(0,0,i.width,i.height),I=r.createLinearGradient(0,0,0,i.height),I.addColorStop(0,"rgba(0,0,0,0)"),I.addColorStop(1,"#000"),r.fillStyle=I,r.fillRect(0,0,i.width,i.height),r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.arc(l.s*i.width,(1-l.v)*i.height,5,0,7),r.stroke()},g=(p=!0)=>{let[m,E,I]=nA(l.h,l.s,l.v),w=dV(m,E,I);if(document.documentElement.style.setProperty("--ink",w),s(w),o.style.background=w,document.activeElement!==A&&(A.value=w),p)try{localStorage.setItem(ki.storageKey,w)}catch{}},f=(p,m=!0)=>{Object.assign(l,fV(p)),h(),u(),g(m)},V=(p,m)=>{let E=I=>{let w=p.getBoundingClientRect();m((I.clientX-w.left)/w.width,(I.clientY-w.top)/w.height)};p.addEventListener("pointerdown",I=>{p.setPointerCapture(I.pointerId),E(I)}),p.addEventListener("pointermove",I=>{I.buttons&&E(I)})};V(i,(p,m)=>{l.s=St(p,0,1),l.v=1-St(m,0,1),u(),g()}),V(n,p=>{l.h=St(p*360,0,359.9),h(),u(),g()}),A.addEventListener("change",()=>{let p=A.value.trim();/^#[0-9a-f]{6}$/i.test(p)&&f(p)});for(let p of ki.presets){let m=document.createElement("button");m.className="dot",m.style.background=p,m.title=p,m.addEventListener("click",()=>f(p)),c.appendChild(m)}e.querySelector(".reset").addEventListener("click",()=>{try{localStorage.removeItem(ki.storageKey)}catch{}f(ki.ink,!1)}),e.querySelector(".bg-toggle").addEventListener("click",()=>e.classList.toggle("open"));let d=getComputedStyle(document.documentElement).getPropertyValue("--ink").trim();f(/^#[0-9a-f]{6}$/i.test(d)?d:ki.ink,!1)}function jc({onColor:s,onScrollCue:e,onInfo:t,onRestart:i}){let r=document.querySelector(".hud"),n=document.querySelector(".intro");return EV(s),document.querySelector("#journey-next").addEventListener("click",e),document.querySelector("#info-link").addEventListener("click",t),document.querySelector("#restart-link").addEventListener("click",i),{update(a){let o=gt(a,.94,1);r.style.opacity=String(1-o),r.setAttribute("aria-hidden",String(o===1)),r.inert=o===1,n.style.opacity=String(1-St(a/.09,0,1)),document.documentElement.style.setProperty("--cover-progress",String(St(a,0,1))),document.documentElement.dataset.phase=a>=.999?"title":a>.82?"approach":"journey"}}}var VV={wuxian:{x:3.45,y:.12,depth:8.5,height:4.2,start:.055,end:.44,order:0,phase:.2},xiaobai:{x:-3,y:-.3,depth:7.5,height:3.4,start:.075,end:.43,order:1,phase:1.4},huangshou:{x:-2.1,y:-1.42,depth:5.8,height:1.4,start:.12,end:.45,order:2,phase:2.4,float:!0},fengxi:{x:3.65,y:.15,depth:9,height:5,start:.36,end:.7,order:0,phase:2.1},agen:{x:-2.8,y:-.46,depth:7,height:3.7,start:.36,end:.68,order:1,phase:3},daji:{x:2.65,y:-1.22,depth:5.8,height:2.2,start:.38,end:.72,order:2,phase:4},xuanli:{x:3.5,y:-.42,depth:8.5,height:4.3,start:.65,end:.84,order:0,phase:3.8},xiaohei:{x:-2.35,y:-1.52,depth:4.6,height:.9,start:.06,end:.2,order:3,phase:.7},diting:{x:3.25,y:-.05,depth:8.4,height:4.3,start:.56,end:.7,order:0,phase:1.9},bidiu:{x:-1.27,y:-1.5,depth:5.4,height:.95,start:.44,end:.58,order:3,phase:6,float:!0},heixiu:{x:-1.65,y:-1.35,depth:5.5,height:1.35,start:.58,end:.85,order:2,phase:5.1,float:!0}};function Jc(s){let e=new He;e.name="Luoxiaohei_Character_Gallery",s.add(e);let t=new fs,i=new y,r=Wr.map(n=>{let a=VV[n.key],o=t.load(n.url);o.colorSpace=st,o.anisotropy=8,o.minFilter=As,o.magFilter=lt;let A=new De({map:o,transparent:!0,opacity:0,alphaTest:.025,depthTest:!1,depthWrite:!1,side:It,toneMapped:!1}),c=new ht(a.height*n.aspect,a.height),l=new Je(c,A);return l.name="Character_"+n.name,l.renderOrder=-20+a.order,l.frustumCulled=!1,e.add(l),{mesh:l,material:A,config:a}});return{root:e,update(n,a,o){let A=1-gt(n,.82,.875);if(e.visible=A>.001&&n>.045,!e.visible)return;let c=Math.min(1,Math.max(.62,a.aspect/1.5)),l=Math.min(1,Math.max(.5,a.aspect/1.4)),h=Math.tan(a.fov*Math.PI/360)/Math.tan(54.95352*Math.PI/360);for(let{mesh:u,material:g,config:f}of r){let V=gt(n,f.start,f.start+.055),d=1-gt(n,f.end-.065,f.end),p=V*d*A;if(u.visible=p>.002,!u.visible)continue;g.opacity=p;let m=(n-f.start)/(f.end-f.start),E=(m-.5)*(10-f.depth)*.18,I=f.float?Math.sin(o*2+f.phase)*.045:0,w=a.projectionMatrix.elements[9]/a.projectionMatrix.elements[5]*f.depth;i.set((f.x+E)*c*h*l,(f.y+I+Math.sin(m*Math.PI)*.06)*h*l+w,-f.depth),a.localToWorld(i),u.position.copy(i),u.quaternion.copy(a.quaternion),u.scale.setScalar(h*l)}}}}function Lc(s,e){let t=document.createElement("button");t.id="autoplay",t.type="button",t.setAttribute("aria-label","\u81EA\u52A8\u64AD\u653E"),t.innerHTML='<svg viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path class="ap-play" d="M4.4 2.3v9.4l6.8-4.7z"/><path class="ap-pause" d="M4.7 2.6v8.8M9.3 2.6v8.8"/></svg><span>\u81EA\u52A8\u64AD\u653E</span>',(e||document.body).appendChild(t);let i=!1,r=null,n=0,a=()=>{t.classList.toggle("on",i),t.querySelector("span").textContent=i?"\u6682\u505C":"\u81EA\u52A8\u64AD\u653E",t.setAttribute("aria-label",i?"\u6682\u505C\u81EA\u52A8\u64AD\u653E":"\u81EA\u52A8\u64AD\u653E")},o=()=>{i&&(i=!1,r=null,a())},A=()=>{if(i)return;let l=s.state.max;scrollY>=l-4&&s.reset(),i=!0,r=null,n=scrollY,a()};t.addEventListener("click",l=>{l.preventDefault(),l.stopPropagation(),i?o():A()});let c=l=>{l.target&&l.target.closest&&l.target.closest("#autoplay")||o()};return addEventListener("wheel",c,{passive:!0}),addEventListener("touchstart",c,{passive:!0}),addEventListener("keydown",l=>{["ArrowDown","ArrowUp","PageDown","PageUp"," ","Home","End"].includes(l.key)&&o()}),addEventListener("scroll",()=>{!i||r===null||(Math.abs(scrollY-r)>6?o():r=null)},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&o()}),{update(l){if(!i)return;let h=s.state.max;if(!h||l<=0)return;let u=h*l/6800;n=Math.min(h,n+u),r=n,window.scrollTo(0,n),n>=h-1&&(n=h,o())},get active(){return i},stop:o,start:A}}var Nc="assets/0009f404a6.mp3";var mV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>';function Hc(){let s=new Audio;s.src=Nc,s.loop=!0,s.volume=.5,s.preload="auto";let e=document.createElement("button");e.id="bgm",e.type="button",e.setAttribute("aria-label","\u665A\u5B89\u55B5 \u80CC\u666F\u97F3\u4E50"),e.innerHTML=mV+'<span class="bgm-label">\u665A\u5B89\u55B5</span>',document.body.appendChild(e);let t=!1,i=()=>{e.classList.toggle("on",t),e.setAttribute("aria-pressed",t?"true":"false")},r=()=>{let l=s.play();l&&l.catch?l.then(()=>{t=!0,i()}).catch(()=>{t=!1,i()}):(t=!0,i())},n=()=>{s.pause(),t=!1,i()};e.addEventListener("click",l=>{l.stopPropagation(),t?n():r()});let a=l=>{l.target&&l.target.closest&&l.target.closest("#bgm")||(t||r(),A())},o=["pointerdown","keydown","wheel","touchstart"],A=()=>o.forEach(l=>window.removeEventListener(l,a,!0));o.forEach(l=>window.addEventListener(l,a,!0)),i(),r();let c={audio:s,start:r,stop:n,get playing(){return t}};return window.__bgm=c,c}var aA=Math.PI/180,IV=document.querySelector("#stage"),ia=document.querySelector("#loading"),hi=new Ir,Or=new ye(getComputedStyle(document.documentElement).getPropertyValue("--ink").trim());try{let s=localStorage.getItem(ki.storageKey);/^#[0-9a-f]{6}$/i.test(s||"")&&(Or.set(s),document.documentElement.style.setProperty("--ink",s))}catch{}var ot=new mr({antialias:!0,powerPreference:"high-performance"});ot.setPixelRatio(Math.min(devicePixelRatio||1,1.5)),ot.outputColorSpace=st,ot.toneMapping=No,ot.toneMappingExposure=1.15,ot.setClearColor(Or,1),IV.prepend(ot.domElement);var Xc=new Ir,CV=new Hs(-1,1,1,-1,0,1),oA=new De({transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1});Xc.add(new Je(new ht(2,2),oA));var xt=wc(),sa=yc(),Ot=sa.camera;function vV(s,e){let t=e.parent,i=new He;i.name="Layout_"+s,i.userData.layoutId=s,i.add(e),e.position.set(0,0,0),e.quaternion.identity(),e.scale.set(1,1,1);let r=xc[s];i.position.fromArray(r.position),i.rotation.set(r.rotation[0]*aA,r.rotation[1]*aA,r.rotation[2]*aA),i.scale.fromArray(r.scale);let n=new He;return n.name="Entrance_"+s,t.add(n),n.add(i),{id:s,anchor:i,lift:n,distance:null}}var Zc=new kt,xV={Flow_Glyph_Pad:6.2,Ember_Level_Dial:6.2};function BV(s,e,t){let i=e>di.entranceStart,r=St((e-di.entranceStart)/di.entranceSpan,0,1),n=t?i?1:0:1-Math.pow(1-r,3);for(let a of s)a.distance===null&&(a.lift.position.y=0,a.lift.updateMatrixWorld(!0),Zc.setFromObject(a.anchor),a.distance=xV[a.id]??Math.max(2,Zc.max.y+.65)),a.lift.visible=i,a.lift.position.y=-(1-n)*a.distance}(async()=>{try{let s=function(B,Y){m.set(B/innerWidth*2-1,1-Y/innerHeight*2),d.setFromCamera(m,Ot);let C=E.flatMap(K=>K.hitAreas).filter(I),x=xt.state.progress>=.995?null:d.intersectObjects(C,!1)[0];p.setFromCamera(m,Ot);let F=I(u.control.surface)?p.intersectObject(u.control.surface,!1)[0]:null;return F&&(!x||F.distance<x.distance)?{owner:u.control,central:!0,action:u.control.hit(F.uv),uv:F.uv}:x?{owner:E.find(K=>K.hitAreas.includes(x.object)),central:!1,action:x.object.userData.action,hit:x}:null},e=function(){ot.setSize(innerWidth,innerHeight,!1),sa.resize(),h.resize(),xt.measure();let B=xt.state.target;scrollTo(0,B*xt.state.max),xt.state.target=B},t=function(B){if(requestAnimationFrame(t),document.hidden)return;let Y=Math.min((B-M)/1e3,.1);M=B,i.update(Y*1e3);let C=xt.state.reduce,x=xt.update(Y,B),F=n.update(x);n.face(Ot),a.update(F),sa.update(x,n.rootZ,u.group,Y,C),o.update(x,Ot),g.update(x,Ot,B/1e3),u.update(x),A.update(x,B,C),c.update(x,B,C),l.update(x,B,C),h.update(x,B,C),BV(f,x,C),V.update(x),Ot.layers.set(0),ot.render(hi,Ot),ot.autoClear=!1,Ot.layers.set(1),ot.render(hi,Ot),h.capture(),Ot.layers.set(2),ot.render(hi,Ot);let K=gt(x,.88,.96);K>0&&(oA.opacity=K,oA.color.copy(Or),ot.render(Xc,CV),ot.clearDepth(),Ot.layers.set(5),ot.render(hi,Ot)),ot.autoClear=!0,Ot.layers.set(0)};ia.textContent="\u7F57\u5C0F\u9ED1 \xB7 \u52A0\u8F7D\u4E2D",await Promise.all([document.fonts.load("200 100px PlexMono"),document.fonts.load("300 100px PlexMono")]),ia.textContent="\u7F57\u5C0F\u9ED1 \xB7 \u5C31\u4F4D";let i=Lc(xt),r=Hc();EA();let n=Fc(hi),a=Kc(hi),o=await Dc(hi),A={root:new He,hitAreas:[],update(){},resize(){}},c={root:new He,hitAreas:[],update(){}},l={root:new He,hitAreas:[],update(){}},h=Oc(hi,ot),u=kc(hi),g=Jc(hi),f=[...[...A.root.children].map(B=>[B.name,B]),...[...h.root.children].map(B=>[B.name,B]),...[...l.root.children].map(B=>[B.name,B]),...[...c.root.children].map(B=>[B.name,B]),["destination",u.root]].map(([B,Y])=>vV(B,Y)),V=jc({onColor:B=>{Or.set(B),ot.setClearColor(Or,1)},onScrollCue:()=>{xt.state.completed=!1,xt.snapTo(Math.min(xt.state.max,scrollY+innerHeight*.8),900)},onInfo:()=>{xt.state.completed=!0,xt.snapTo("max",2200)},onRestart:()=>{xt.state.completed=!1,xt.snapTo(0,1400)}}),d=new Gr;d.layers.set(3);let p=new Gr;p.layers.set(1);let m=new ee,E=[A,c,l,h],I=B=>{for(let Y=B;Y;Y=Y.parent)if(!Y.visible)return!1;return!0},w=null;ot.domElement.addEventListener("pointerdown",B=>{w=[B.clientX,B.clientY]}),ot.domElement.addEventListener("pointercancel",()=>{w=null}),ot.domElement.addEventListener("pointerup",B=>{if(!w||Math.hypot(B.clientX-w[0],B.clientY-w[1])>8){w=null;return}w=null;let Y=s(B.clientX,B.clientY);!Y||!Y.action||(Y.central?Y.action==="enter"?(xt.state.completed=!0,xt.snapTo("max",2200)):Y.owner.interact():Y.owner.interact(Y.hit))}),ot.domElement.addEventListener("pointermove",B=>{let Y=s(B.clientX,B.clientY);u.control.setPointer(Y&&Y.central?Y.uv:null),ot.domElement.style.cursor=Y&&Y.action?"pointer":""}),ot.domElement.addEventListener("pointerleave",()=>u.control.setPointer(null)),addEventListener("resize",e),e(),ia.remove(),xt.reset(),window.__replica={camera:Ot,cheetah:n,rig:sa,scroll:xt,scene:hi,characters:g};let M=performance.now();requestAnimationFrame(t)}catch(s){ia.textContent="\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u3002",console.error(s),document.documentElement.dataset.error=String(s)}})();})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
