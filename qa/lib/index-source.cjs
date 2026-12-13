/* 117-3 2단계: index.html 의 내부 <style> 이 ui545/legacy-inline/*.css(순서 보존 모듈)로 옮겨졌다.
   소스 문자열을 검사하는 기존 시험이 같은 내용을 보도록, 링크 자리에 원래 <style id="…"> 블록들을 다시 펼친 index.html 문자열을 돌려준다(파일은 바꾸지 않음). */
const fs=require('fs'),path=require('path');
module.exports=function indexSource(root=path.join(__dirname,'..','..')){
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 return html.replace(/<link rel="stylesheet" href="(ui545\/legacy-inline\/[^"]+\.css)">/g,(m,href)=>{
  const css=fs.readFileSync(path.join(root,href),'utf8').replace(/url\('\.\.\/\.\.\//g,"url('");
  const parts=css.split(/\n\/\* ── <style id="([^"]*)"> ── \*\/\n/);let out='';
  for(let i=1;i<parts.length;i+=2){const id=parts[i];out+=(id==='main'?'<style>':'<style id="'+id+'">')+'\n'+parts[i+1].replace(/\n$/,'')+'\n</style>\n'}
  return out.replace(/\n$/,'');
 });
};
