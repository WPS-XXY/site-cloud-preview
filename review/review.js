const pages=[
['home','功能总览','按模块查看交互、触发条件和验收要点。每个场景可单独复制链接。'],
['preview','HTML 与网站预览','对比单文件和网站的打开方式，切换 H5、宽幅和源码。','HTML 直接渲染，不生成 localhost 链接。文件夹定位原文件，保留线上右键菜单。|网站的 localhost 链接在右侧 Canvas 打开，支持局部编辑。右键提供打开、在独立窗口打开、另存为、在文件夹中显示。|升级后历史 HTML 仅打开网站，顶部提示 3 秒。'],
['update','卡片与发布','切换三种主题和发布状态，检验对话卡片与右侧 Canvas 同步。','发布、已发布均无提示点。仅有未同步修改时显示更新发布。|圆点 6px、外描边 1px，圆心向内 2px。浅色 #E2651A、素笺 #BB5025、深色 #D0601D。|取消或失败保留提示。更新成功保留链接，停止分享后回到发布。'],
['stats','访问分析','仅统计公网发布后的访客。切换日期范围与趋势粒度。','未发布时不开放仪表盘。工作区预览不计入访问。|总览展示累计数据，区间指标对比前一等长周期，访问记录按最近访问倒序。'],
['enable','云服务启用','切换用户身份、对话与面板入口，体验拦截、升级返回及配置。','生成需要持久化的网站或主动申请时触发。面板启用需向对话发送「为本网站启用云服务」。|Ask 默认不选。跳过可预览和发布，数据不入库。升级返回后重新校验，确认后才占用名额。'],
['data','数据库','选择数据表，查看字段类型、刷新与分页。','启用后展示真实数据表。访客提交成功后需持久化，刷新可查。每页 50 条。'],
['files','文件存储','上传、复制链接、刷新及二次确认删除。仅在页面内模拟，请勿选择真实业务文件。','生产环境应显示完整路径、大小及 MIME，复制可公开访问的链接。删除取消不影响原文件。'],
['sites','管理网站与名额','查看名额、关闭云服务、返回任务继续启用。','默认进入我创建的网站。发布和云服务状态独立。关闭后释放一个名额，已耗用资源点不退还。|满额时可管理、升级或跳过。旗舰版隐藏升级入口。'],
['usage','云服务用量','对比正常、预警和耗尽三种浮层。升级按钮贴近说明。','资源点账号共享，与账户智点独立。启用或因耗尽暂停时保留管理和用量入口。|说明区随内容增高，升级按钮上间距 12px。重置日期跟随权益周期。'],
['notice','通知、暂停与恢复','查看 90% 预警、耗尽、访客拦截及自动恢复。','用量达到 90% 和 100% 时分别提醒。耗尽保留数据，重置或升级后自动恢复因耗尽暂停的网站。'],
['change','套餐变更','演示限免期升级、降级超限、到期与续费后的服务状态。','升级保留本周期消耗量并补发差额。降级按最近一次使用倒序保留名额。|到期停止发放资源点，保留历史数据与静态访问。续费后重新核对名额。'],
['events','埋点与监控','按触发时机核对事件与参数。此页面不采集访问者数据。']]
const $=q=>document.querySelector(q),main=$('main'),dlg=$('dialog'),link=(k,t)=>'<a href="#'+k+'">'+t+'</a>',btn=(t,fn,yes=false)=>'<button class="'+(yes?'primary':'')+'" onclick="'+fn.replaceAll('"','&quot;')+'">'+t+'</button>',tabs=(a,f)=>'<div class="row"><b>场景</b>'+a.map((x,i)=>btn(x,f+'('+i+')')).join('')+'</div><div id="demo"></div>',table=(h,r)=>'<table><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+r.map(a=>'<tr>'+a.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table>'
let timer,run
function toast(t){clearTimeout(timer);$('#tip').textContent=t;timer=setTimeout(()=>$('#tip').textContent='',3000)}
async function copy(t){try{await navigator.clipboard.writeText(t);toast('已复制')}catch{prompt('复制链接',t)}}
function ask(t,d,b,f){$('dialog h2').textContent=t;$('dialog p').textContent=d;$('#confirmBtn').textContent=b;$('#confirmBtn').onclick=()=>{dlg.close();f()};dlg.showModal()}
function show(h){$('#demo').innerHTML='<div style="margin-top:20px">'+h+'</div>'}
function render(){
 clearTimeout(run);let k=location.hash.slice(1),i=pages.findIndex(a=>a[0]===k);if(['draft','live'].includes(k))i=2;if(i<0)i=0
 const [id,title,intro,notes]=pages[i];$('nav').innerHTML=pages.map(([a,b],j)=>({1:'<b>产物与发布</b>',4:'<b>云服务 · 限免期</b>',11:'<b>数据</b>'}[j]||'')+'<a class="'+(j===i?'active':'')+'" href="#'+a+'">'+b+'</a>').join('')
 main.innerHTML='<h1>'+title+'</h1><p>'+intro+'</p><div class="box" id="stage"></div>'+(notes?'<div class="box"><h2>验收要点</h2><ul>'+notes.split('|').map(t=>'<li>'+t+'</li>').join('')+'</ul></div>':'')+(i?'<footer>'+link('home','返回目录')+link(pages[(i+1)%pages.length][0],'下一项 →')+'</footer>':'')
 const stage=$('#stage')
 if(!i)stage.innerHTML='<div class="grid">'+pages.slice(1).map(([a,b,c],j)=>link(a,'<small>'+String(j+1).padStart(2,'0')+'　↗</small><b>'+b+'</b>'+c)).join('')+'</div>'
 else if(i===2)stage.outerHTML='<iframe title="发布模拟" src="release.html#'+k+'"></iframe>'
 else if(i===3)statsUI()
 else if(i===11)stage.innerHTML=table(['事件','触发','参数'],[['预览切换','独立窗口 / H5','预览类型、设备类型'],['云服务启用','确认启用','入口、剩余名额'],['名额已满','拦截曝光','管理 / 升级 / 暂不'],['仪表盘查看','打开标签页','时间范围'],['文件上传 / 删除','面板操作','文件类型、大小']])+'<h2 style="margin-top:24px">监控指标</h2>发布后启用转化率 · 发布后 7 日仪表盘查看率 · 资源点用量 · 名额满额率 · 满额提示到升级页点击率'
 else {let [a,f]=({1:[['HTML','网站','H5','源码','局部编辑'],preview],4:[['体验版','付费版','面板','配置失败','名额已满'],enable],5:[['报名表','场次表','刷新'],db],6:[['文件列表','刷新'],files],7:[['名额未满','名额已满','旗舰满额'],sites],8:[['正常','预警','耗尽','旗舰耗尽'],usage],9:[['90%','100%','创建者','访客','恢复'],notice],10:[['升级','降级','到期'],change]})[i];stage.innerHTML=tabs(a,f.name);f(0)}
 window.scrollTo(0,0)
}
let text='开放日议程'
function preview(i){show('<p>'+['开放日议程.html · 单文件预览','localhost · 网站预览','移动端 · 375px','index.html','点击标题即可编辑'][i]+'</p><div id="sample"></div>'+(i!==3?btn('宽幅预览','document.getElementById(\'sample\').requestFullscreen()')+btn('在独立窗口打开','separate()'):''))
const el=$('#sample');if(i===3){el.textContent='<h1>'+text+'</h1>\n<p>10:00　主题分享</p>';return}
if(i===2)el.style.maxWidth='375px';el.innerHTML='<h1></h1><p>12 月 28 日 · 北京</p>10:00　主题分享<hr>14:00　网站工作坊<hr>16:00　开放交流';el.firstChild.textContent=text;if(i===4){el.firstChild.contentEditable=true;el.firstChild.oninput=e=>text=e.target.textContent;el.firstChild.focus()}}
function separate(){let w=window.open('','_blank','width=940,height=700');if(w){w.document.body.style.cssText='padding:60px;font:18px/2 system-ui;white-space:pre-wrap';w.document.body.textContent=$('#sample').innerText}}
function enable(i){clearTimeout(run);show([
'<h2>升级套餐，限时免费体验云服务</h2><p>体验版暂未开放云服务，仍可预览和发布网站，报名和附件不会保存到云端</p>'+btn('跳过','skip()')+btn('查看套餐','upgrade()',true),
'<h2>是否为「开放日议程」启用云服务？</h2><p>启用后占用 1 个网站名额，当前剩余 3 个</p><label><input type="radio" name="pick" value="yes"> 启用云服务（限时免费） · 保存报名和附件</label><label><input type="radio" name="pick"> 暂不启用 · 使用演示数据</label><footer>'+btn('跳过','skip()')+btn('完成','choose()',true)+'</footer>',
'<h2>云服务未启用</h2><p>启用后可使用云数据库、文件存储及账号登录</p>'+btn('启用云服务','toast("为本网站启用云服务");enable(1)',true),
'<h2>云服务配置失败</h2><p>网站内容已保留，请重试配置</p>'+btn('重试配置','build()',true),
'<h2>云服务网站名额已满（5/5）</h2><p>已有网站不受影响，关闭其他网站的云服务可释放名额</p>'+link('sites','前往管理')+btn('查看套餐','upgrade()')+btn('跳过','skip()')][i]);if(i===1){$('#demo .primary').disabled=true;$('#demo').onchange=()=>{$('#demo .primary').disabled=false}}}
function choose(){if($('input:checked')?.value==='yes')build();else skip()}
function skip(){show('已跳过，继续使用演示数据。'+link('draft','预览与发布'))}
function upgrade(){ask('升级套餐','演示升级成功后返回原任务，重新校验名额和资源点。','模拟升级成功',()=>enable(1))}
function build(){show('正在创建数据库和文件存储… '+btn('取消','enable(2)'));run=setTimeout(()=>show('云服务已启用 '+link('data','查看数据库')+link('files','文件存储')+link('sites','管理网站')+link('usage','云服务用量')),900)}
let tab=0,pg=0
function db(i){if(i!==2){tab=i;pg=0}else toast('已刷新');let n=tab?3:96
show('<h2>'+(tab?'sessions':'registrations')+' · '+n+' 条</h2>'+table(['#','名称 · Text','开始时间 · Date','人数 · Number'],Array.from({length:Math.min(50,n-pg*50)},(_,j)=>{let k=pg*50+j+1;return [k,(tab?'场次 ':'访客 ')+k,'12-28 '+[10,14,16][k%3]+':00',tab?32:1]}))+'<footer>'+(pg?btn('上一页','pg--;db(2)'):'')+'第 '+(pg+1)+' 页 · 每页 50 条'+(n>50&&!pg?btn('下一页','pg++;db(2)'):'')+'</footer>')}
let docs=[['uploads/sample.png','124 KB','image/png']]
function files(i){if(i)toast('已刷新');show('<input id="upload" type="file" aria-label="上传文件">'+table(['文件路径','大小','类型','操作'],docs.map(([n,s,t],j)=>['<span class="path"></span>',s,t,btn('复制链接','copy("https://example.org/"+encodeURI(docs['+j+'][0]))')+btn('删除','removeDoc('+j+')')]))+'<p>演示仅记录文件名与大小，链接使用示例域名。</p>');document.querySelectorAll('.path').forEach((x,j)=>x.textContent=docs[j][0]);$('#upload').onchange=e=>{let f=e.target.files[0];if(f){docs.push(['uploads/'+f.name,f.size+' B',f.type||'—']);files(0)}}}
function removeDoc(j){ask('删除文件？',docs[j][0],'确认删除',()=>{docs.splice(j,1);files(0)})}
function sites(i){let n=[2,5,20][i];show('<div class="row"><h2>我创建的 · 管理网站 '+n+'/'+(i===2?20:5)+'</h2>'+link('enable','返回原任务')+'</div>'+(i?'<p>名额已满，关闭其他网站的云服务可释放名额</p>'+(i===1?btn('查看套餐','upgrade()'):''):'')+table(['网站','状态','操作'],Array.from({length:n},(_,j)=>['示例网站 '+(j+1),(j%2?'未发布':'已发布')+' · 已启用云服务',btn('关闭云服务','releaseSite('+(j+1)+')')])))}
function releaseSite(n){ask('关闭「示例网站 '+n+'」的云服务？','关闭后将释放 1 个名额，访客无法提交数据、上传文件或登录，已消耗资源点不返还','关闭云服务',()=>{show('已释放 1 个云服务网站名额，原发布状态保留。'+btn('返回原任务继续启用','enable(1)',true))})}
function usage(i){let used=[1440,2160,2400,9600][i],max=i===3?9600:2400
show('<div class="box mini"><h2>云服务用量　<mark>限时免费</mark></h2><div class="row"><span>本周期已用 <b style="font-size:16px">'+used.toLocaleString('en-US')+'</b> / '+max.toLocaleString('en-US')+' 点</span><u style="text-decoration-style:dashed" title="所有网站共享云服务资源点，不消耗账户智点，将于 '+new Date(Date.now()+12*86400000).toLocaleDateString()+' 重置">12 天后重置</u></div><div style="height:6px;background:#eee;border-radius:6px;overflow:hidden;margin:8px 0"><div style="height:100%;width:'+used/max*100+'%;background:'+['#316ce6','#ee9928','#df5252','#df5252'][i]+'"></div></div><p>'+['云服务资源点用于数据库、文件存储及服务调用，升级套餐可获得更多资源点','云服务资源点即将用尽，剩余 240 点。用尽后云服务暂停，数据保留，升级套餐可获得更多资源点','云服务资源点已用尽，云服务已暂停，历史数据已保留。升级套餐可提前恢复，或等待资源点重置','云服务资源点已用尽，云服务已暂停，历史数据已保留，重置后自动恢复'][i]+'</p>'+(i===3?'':'<footer>'+btn('升级套餐','change(0)',true)+'</footer>')+'</div>')}
function notice(i){show('<h2>'+['本周期云服务资源点已使用 90%','本周期云服务资源点已用尽','云服务已暂停','暂时无法访问','云服务已恢复'][i]+'</h2><p>'+['剩余 240 点，用尽后云服务将暂停','历史数据已保留，重置后自动恢复','数据已保留，升级套餐可提前恢复','网站暂时无法提交、上传或登录，请稍后再试','本周期资源点已发放，云服务已自动恢复'][i]+'</p>'+(i===4?link('sites','管理网站'):i===3?'':btn('查看云服务用量','usage('+(i?2:1)+')')+btn('升级套餐','change(0)',true)))}
function change(i){show('<h2>'+['进阶版权益已生效','云服务网站名额已调整','套餐已到期，云服务已暂停'][i]+'</h2><p>'+['可为 10 个网站启用云服务，本周期已用 2,400 / 4,800 点。因耗尽暂停的网站已恢复。','保留最近使用的 5 个网站，另 2 个已暂停，历史数据及发布状态保留。','静态页面仍可访问，历史数据已保留。续费后重新校验名额。'][i]+'</p>'+(i===2?btn('模拟续费','notice(4)',true):link('sites','管理网站')))}
function statsUI(){
 $('#stage').innerHTML='<h2>数据总览　<small>公网访问 · 模拟数据</small></h2><div class="grid"><div class="num">总用户数<b>3,826</b></div><div class="num">总页面访问数<b>18,492</b></div></div><br><div class="row"><b>访问分析</b><select id="range"><option value="7">近 7 天</option><option value="30">近 30 天</option><option value="90">近 90 天</option><option value="0">自定义</option></select><select id="grain"><option value="1">日</option><option value="7">周</option><option value="30">月</option></select></div><div id="dates" hidden><input type="date" id="from"> 至 <input type="date" id="to"></div><div id="demo"></div>'
 const day=86400000,iso=t=>new Date(t).toISOString().slice(0,10)
 $('#from').value=iso(Date.now()-6*day);$('#to').value=iso(Date.now())
 $('#stage').onchange=()=>{let n=+$('#range').value,g=+$('#grain').value;$('#dates').hidden=!!n;let end=n?Date.now():$('#to').valueAsNumber
 if(!n)n=(end-$('#from').valueAsNumber)/day+1
 if(!Number.isFinite(n)||n<1||n>366)return show('请选择 1 至 366 天的有效区间')
 let values=Array.from({length:2*n},(_,j)=>{let a=Math.round(15+6*Math.sin((Math.floor(end/day)-2*n+j)*1.7)+j%8);return [a,Math.floor(a*.48),a*3+j%11]})
 let v=values.slice(n),sum=(data,j)=>data.reduce((a,b)=>a+b[j],0)
 let html='<p>'+iso(end-(n-1)*day)+' 至 '+iso(end)+'</p><div class="grid">'+['用户数','新增用户数','页面访问数'].map((t,j)=>{let a=sum(v,j),b=sum(values.slice(0,n),j);return '<div class="num">'+t+'<b>'+a+'</b>环比 '+(a>=b?'+':'')+((a/b-1)*100).toFixed(1)+'%</div>'}).join('')+'</div>'
 let arr=[],times=[]
 v.forEach((d,j)=>{let date=iso(end-(n-j-1)*day),key=g===30?date.slice(0,7):Math.floor(j/g);if(times.at(-1)!==key){times.push(key);arr.push([0,0,0])}d.forEach((x,k)=>arr.at(-1)[k]+=x)})
 for(let ids of [[0,1],[2]]){let max=Math.max(...arr.map(a=>a[ids[0]]));html+='<br><b>'+(ids.length===2?'用户趋势 · 蓝色为用户数，绿色为新增':'页面访问趋势')+'</b><svg viewBox="0 0 700 130" style="display:block;width:100%;background:linear-gradient(#fff,#f3f7ff)">'+ids.map(j=>{let color=j===1?'#1d9974':'#316ce6',points=arr.map((a,k)=>[arr.length===1?350:10+680*k/(arr.length-1),120-105*a[j]/max]);return '<polyline fill="none" stroke="'+color+'" stroke-width="2" points="'+points.join(' ')+'"/>'+points.map(([x,y],k)=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="'+color+'"><title>'+arr[k][j]+'</title></circle>').join('')}).join('')+'</svg>'}
 show(html+'<br><h2>访问记录</h2>'+table(['用户','访问次数','最近访问'],[1,2,3].map(j=>['访客 0'+j,6-j,iso(end)+' '+(16-j)+':20'])))}
 $('#stage').onchange()
}
onhashchange=render;render()
