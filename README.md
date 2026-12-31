Motor de búsqueda para blogs de Blogger
=====================================

Previsualizacion:
-----------------

![](./public/preview.jpg)

![](./public/preview2.jpg)

Descripción:
------------

Este buscador se utiliza para encontrar publicaciones de nuestro blog de Blogger, relacionadas con el término de búsqueda introducido. Podemos utilizarlo dentro del blog de Blogger o en una página web externa.

Tecnologías utilizada:
----------------------

*   HTML
*   CSS
*   JavaScript - jQuery
*   Webpack

Requisitos:
----------------------
*   Tener jQuery cargado en tu blog de Blogger. Si todavía no lo tienes, puedes copiar directamente el código de [codes/index.html](./codes/index.html), que ya incluye el CDN de jQuery.

Personaliza el buscador:
------------------------

Puedes modificar las propiedades del buscador —nombre o logo, colores, textos y cantidad de resultados— en el [configurador visual](https://edeptec.github.io/blogger-blog-search-engine). La página muestra una vista previa en vivo y genera los códigos CSS, HTML y JavaScript listos para copiar en tu página de Blogger.

También puedes ejecutar `npm run dev` y abrir `http://localhost:3000/customization.html` para usar el configurador localmente. Para generar la versión optimizada de producción y actualizar automáticamente `src/style.min.css`, ejecuta `bun run build` o `npm run build`.

Como usarlo:
------------

Para personalizar la versión actual y copiar sus códigos, usa el configurador visual descrito arriba. Las instrucciones siguientes conservan el método manual.

1.  Crea una nueva página en tu blog de blogger. 
![](./public/crear-nueva-pagina.png)
2.  Pega los siguientes códigos en tu pagina de blogger.
* Codigo CSS:
Código obtenido del archivo [./src/style.min.css](./src/style.min.css).
```html
<style type = "text/css">
:root{--color-primario:#313234;--color-secundario:#ff1a00;--color-terciario:#999;--color-texto-p:#5e5e5e;--color-borde:#e0e0e0;--color-fondo-input:#f8f9fa;--color-fondo-pagina:#f5f7fa;--color-fondo-tarjeta:#fff;--color-fondo-etiqueta:#f5f5f5;--color-etiqueta:#666;--color-secundario-hover:#e01600;--sombra-suave:0 2px 10px rgba(0,0,0,.08);--sombra-enfocado:0 4px 15px rgba(0,0,0,.12);--radio-borde:12px;--transicion-rapida:all 0.3s ease}*{box-sizing:border-box;margin:0;padding:0;word-wrap:break-word}body{color:var(--color-primario);line-height:1.6}ul li{list-style:none!important}.posts-search-container{align-items:center!important;background-color:var(--color-fondo-pagina)!important;color:var(--color-primario);display:flex!important;flex-direction:column!important;gap:2rem!important;justify-content:flex-start!important;min-height:100vh!important;padding:3rem 0 5rem!important}.search-logo{color:var(--color-primario);font-size:2.5rem!important;height:max-content;margin-bottom:2rem!important;text-align:center!important;width:100%!important}.search-logo img{height:auto;max-width:100%!important;transition:transform .5s ease;width:280px!important}.search-logo img:hover{transform:scale(1.03)}.search-input-container{align-items:center!important;background:var(--color-fondo-input);border:2px solid var(--color-borde)!important;border-radius:var(--radio-borde)!important;box-shadow:var(--sombra-suave);display:flex!important;gap:0!important;justify-content:space-between!important;margin-bottom:1.5rem!important;max-width:700px!important;min-width:50%!important;overflow:hidden;padding:0!important;transition:var(--transicion-rapida)!important;width:100%}.search-input-container:focus-within{border-color:var(--color-secundario)!important;box-shadow:var(--sombra-enfocado)!important}.search-input-container input{background-color:transparent!important;border:none!important;color:var(--color-primario)!important;font-family:inherit!important;font-size:1.1rem!important;outline:none!important;padding:1.2rem 1.5rem!important;width:100%!important}.search-input-container input::placeholder{color:#a0a0a0}#postPageSearchBtn{align-items:center;background:var(--color-secundario);border:none;color:#fff;cursor:pointer!important;display:flex;font:inherit;font-size:1.2rem;justify-content:center;padding:1.2rem 1.8rem!important;transition:var(--transicion-rapida)}#postPageSearchBtn:hover{background:var(--color-secundario-hover)}.search-results-container{margin:0 auto;max-width:900px;width:100%!important}.loading{color:var(--color-terciario);font-size:1.5rem!important;padding:2rem;text-align:center!important}.posts-search-info{background:var(--color-fondo-tarjeta);border-radius:8px;box-shadow:var(--sombra-suave);color:var(--color-texto-p);font-size:1.1rem;margin:0 auto 1.5rem;max-width:700px;padding:1.5rem 2rem!important;text-align:center!important;width:100%}.posts-search-info b{color:var(--color-primario)}.posts-results-container{display:flex!important;flex-direction:column!important;gap:1.8rem!important;margin-bottom:2rem}.post-searched__content{background:var(--color-fondo-tarjeta);border-left:4px solid transparent;border-radius:10px;box-shadow:var(--sombra-suave);display:grid!important;gap:.8rem!important;padding:1.8rem!important;transition:var(--transicion-rapida)}.post-searched__content:hover{border-left-color:var(--color-secundario);box-shadow:0 5px 15px rgba(0,0,0,.1);transform:translateY(-3px)}.post-content__url{color:var(--color-primario)!important;text-decoration:none!important}.post-content__url p{font-size:1.5rem!important;font-weight:700!important;line-height:1.4!important;margin-bottom:.5rem!important;transition:var(--transicion-rapida)}.post-content__url:hover p{color:var(--color-secundario)!important}.post-content__info{color:var(--color-texto-p);font-size:1rem;padding-left:0!important;text-decoration:none!important}.post-date{color:var(--color-terciario)!important;font-weight:500}.post-content-tags{display:flex!important;flex-wrap:wrap!important;gap:.5rem!important;margin-top:.5rem}.tag-text{background:var(--color-fondo-etiqueta);border:1px solid var(--color-borde)!important;border-radius:20px;color:var(--color-etiqueta);font-size:.85rem;padding:.3rem .7rem!important;transition:var(--transicion-rapida)}.tag-text:hover{background:#eaeaea;color:var(--color-primario)}.post-content__ad{color:#777;display:flex;flex-wrap:wrap;font-size:.9rem;gap:1rem;margin-top:.8rem}.post-content__ad span{align-items:center;display:flex;gap:.3rem}.post-content__ad b{color:var(--color-primario)}.pagination-container{margin-top:2rem}.pagination-container,.pagination-container-info{display:flex!important;justify-content:center!important}.pagination-container-info{margin-bottom:1.5rem}.pagination-container-info p{background:var(--color-fondo-tarjeta);border:1px solid var(--color-borde)!important;border-radius:8px;box-shadow:var(--sombra-suave);font-size:.95rem;margin-bottom:0!important;padding:.8rem 1.5rem!important}ul#pagination{align-items:center!important;display:flex!important;flex-wrap:wrap!important;gap:.5rem!important;justify-content:center!important;list-style:none!important;margin-top:0!important}ul#pagination li:before{content:""!important}.page-number{background-color:var(--color-fondo-tarjeta)!important;border:1px solid var(--color-borde);border-radius:6px;color:var(--color-primario)!important;display:block;font-weight:500;padding:.7rem 1.1rem!important;text-decoration:none!important;transition:var(--transicion-rapida)}.page-number:hover{background-color:#f0f0f0!important;transform:translateY(-2px)}.page-li-focus{background:var(--color-secundario)!important;border-color:var(--color-secundario)!important;color:#fff!important}.no-results{color:var(--color-terciario);font-size:1.2rem;padding:3rem;text-align:center}.no-results i{color:#ddd;font-size:3rem;margin-bottom:1rem}@media screen and (max-width:768px){.posts-search-container{padding:2rem 0 3rem!important}.search-logo{font-size:2rem!important;margin-bottom:1.5rem!important}.search-logo img{width:200px!important}.search-input-container{flex-direction:row;max-width:95%!important}.search-input-container input{font-size:1rem!important;padding:1rem 1.2rem!important}#postPageSearchBtn{padding:1rem 1.5rem!important}.post-searched__content{padding:1.5rem!important}.post-content__url p{font-size:1.3rem!important}.post-content__ad{flex-direction:column;gap:.5rem}ul#pagination{gap:.3rem}.page-number{font-size:.9rem;padding:.6rem .9rem!important}}@media screen and (min-width:768px) and (max-width:1024px){.search-logo img{width:240px!important}.search-input-container{max-width:85%!important}}@keyframes fadeIn{0%{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}.post-searched__content{animation:fadeIn .5s ease forwards}.search-input-container{animation:fadeIn .7s ease}
</style>
```
* Código HTML:
Código obtenido del archivo [./src/index.html](./src/index.html).
```html
<div id="searchEngineRoot" class="posts-search-container container"></div>
```
* Código JavaScript:
Código obtenido del archivo [./dist/index.js](./dist/index.js).
```html
<script type = "text/javascript">
(()=>{"use strict";let t={blogUrl:"",textOrImgUrl:"Nombre o logo de tu blog",resultsPerPage:10,searchPlaceholder:"Ingrese el termino de busqueda.",searchButtonText:"🔎",initialMessage:"Bienvenido! Para comenzar ingrese el termino de busqueda.",colors:{"--color-primario":"#313234","--color-secundario":"#ff1a00","--color-secundario-hover":"#e01600","--color-terciario":"#999999","--color-texto-p":"#5e5e5e","--color-borde":"#e0e0e0","--color-fondo-input":"#f8f9fa","--color-fondo-pagina":"#f5f7fa","--color-fondo-tarjeta":"#ffffff","--color-fondo-etiqueta":"#f5f5f5","--color-etiqueta":"#666666","--radio-borde":"12px"},monthFormat:["","Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sept","Oct","Nov","Dic"]},e=window.BloggerSearchSettings||{},n={...t,...e,colors:{...t.colors,...e.colors||{}}};function o(){let t=`${n.blogUrl}/feeds/posts/default/?alt=json-in-script&max-results=500`;return $.ajax({url:t,type:"get",dataType:"jsonp",success:function(t){return t},error:function(t,e,n){return n}})}let r=t=>{let e=document.createElement("div");e.classList.add("post-searched__content");let o="",r="",s=$("<div>").html(t.content.$t);r=s.find("p.blog-post-description").text()?s.find("p.blog-post-description").text():"Descripcion del post";for(let e=0;e<t.link.length;e++)if(t.link[e].rel=="alternate"){o=t.link[e].href;break}let a=t.published.$t,c=a.substring(0,4),l=a.substring(5,7),i=a.substring(8,10),u=n.monthFormat[parseInt(l,10)]+" "+i+", "+c,d=t.updated.$t,p=d.substring(0,4),f=d.substring(5,7),g=d.substring(8,10),h=n.monthFormat[parseInt(f,10)]+" "+g+", "+p;return e.innerHTML=`\n    <a target ="_blank" class = "post-content__url" href = "${o}"><p>${t.title.$t}</p></a>\n      <p class="post-content__info">\n                <span class ="post-date" >${u}</span> - ${r.slice(0,200)}${r.length>200?"...":""} \n              </p>\n              <p class="post-content-tags">${t.category!==void 0?t.category.map(t=>`<span class= "tag-text">${t.term}</span>`).join(""):'<span class= "tag-text">No tags found</span>'}</p>\n              <p class="post-content__ad">\n                  <span><b>Autor:</b> ${t.author[0].name.$t}</span> |\n                  <span><b>Ultima actualización:</b> ${h}</span>\n            </p>`,e},s=function(t,e){let o=$(".posts-results-container");o.html(""),t=t.slice((e-1)*n.resultsPerPage,e*n.resultsPerPage),o.append(t.map(t=>r(t)))},a=function(t,e){let n=e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();if(!n)return[];let o=n.split(/\s+/);return(t.feed.entry||[]).filter(t=>{let e=t.title?.$t||"",n=t.content?.$t||t.summary?.$t||"",r=`${e} ${n}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");return o.every(t=>r.includes(t))})};function c(t,e){(async()=>{try{let n=await o(),{entry:r}=n.feed,s=e.feed.entry.length;r.length!==s&&c(t,n)}catch(t){console.error("Error fetching data:",t)}})();let r=$(".posts-search-info"),l=$("#logo");r.html("Cargando...");if(t==="")return r.html("Error, Ingrese un termino de busqueda.");if(!function(t){let e=new RegExp(/^[A-Za-z0-9\s]+$/g);return t.trim(),t.match(e)}(t))return r.html("Error, No se admiten caracteres especiales como terminos de busqueda.");let i=new URL(window.location.href);i.searchParams.set("search",t),window.history.pushState({},"",i.href),l.animate({height:0},300),setTimeout(()=>{l.hide()},500);let u=a(e,t);if(u===void 0)return r.html(`No Se encontaron resultados para el termino de busqueda : <b>"${t}"</b>`);r.html(`Se encontraron <b>${u.length}</b> resultados para el termino de busqueda : <b>"${t}"</b>`);let d=function(t){let e=$("#pagination"),o=Math.ceil(t/n.resultsPerPage);e.html("");for(let t=1;t<=o;t++)e.append('<li ><a href = "#" class = "page-number">'+t+"</a></li>");return $(".page-number").first().addClass("page-li-focus"),o}(u.length),p=$(".pagination-container-info"),f=t=>{p.html(`<p>Pagina <b>${t}</b> de <b>${d}</b></p>`)};$(".page-number").each((t,e)=>{$(e).on("click",function(){f(t+1),$(".page-number").removeClass("page-li-focus"),$(e).addClass("page-li-focus"),s(u,t+1)})}),d>1&&f(index+1),s(u,1)}let l=c;jQuery(async function(){let t=document.getElementById("searchEngineRoot");Object.entries(n.colors).forEach(([e,n])=>{t.style.setProperty(e,n)}),$("#searchEngineRoot").html('<div class="search-logo" id="logo"></div>\n      <div class="search-input-container">\n        <input\n          type="text"\n          name=""\n          id="searchInput"\n        /><button type="button" id="postPageSearchBtn"></button>\n      </div>\n      <p class="posts-search-info"></p>\n      <div class="search-results-container" id="searchResultsContainer"></div>'),$("#searchResultsContainer").html(' \n        <div class="pagination-container-info"></div>\n        <div class="posts-results-container"></div>\n        <div class="pagination-container"><ul id="pagination"></ul></div>');let e=$(".posts-search-info"),r=$("#searchInput"),s=$("#postPageSearchBtn");r.attr("placeholder",n.searchPlaceholder),s.text(n.searchButtonText),s.attr("aria-label",n.searchButtonText);let a=new URL(window.location.href).searchParams.get("search");e.text(n.initialMessage);try{let t=await o();if(a)l(a,t),r.val(a);let e=document.getElementById("logo"),c=(()=>{try{let t=new URL(n.textOrImgUrl);return["http:","https:"].includes(t.protocol)?t.href:null}catch{return null}})();if(c){let t=document.createElement("img");t.src=c,t.alt="Logo del blog",e.append(t)}else{let t=document.createElement("p");t.textContent=n.textOrImgUrl,e.append(t)}let i="";r.on("input",function(){i=r.val().toLocaleLowerCase()}),s.on("click",function(){l(i,t)}),r.on("keydown",function(e){e.key!=="Enter"||l(i,t)})}catch{e.html("Ha ocurrido un error al obtener los datos. Por favor recargue la pagina.")}})})();
</script>  
```
* Debe quedar así:
![image](./public/orden-del-codigo.png)

Para modificar el texto de la página inicial o cambiarlo por una imagen:
![image](./public/modificar-texto-img.png) 

 buscamos la propiedad: <span style="color:orange; font-weight:bold">textOrImgUrl</span> y modificar su <span style="color:green; font-weight:bold">valor</span> el cual puede ser un texto o una imagen.
![imagen](./public/text-or-img.png)

Ejemplo:
* Usando texto:
```javascript	
textOrImgUrl:"EDEPTEC"
```
![imagen](./public/with-text-example.png)
* Usando imagen:
```javascript
textOrImgUrl:"https://www.example.com/example.png"
```
![imagen](./public/with-image-example.png)

Aclaraciones:
----------------------
Como en estamos usando el buscador en blogger no es necesario modificar el valor de la propiedad blogUrl. 
![imagen](./public/blogUrl-not-modified.png)
Si vamos a utilizar el buscador en una pagina web diferente, si es necesario ingresar la url de nuestro blog en la propiedad blogUrl.