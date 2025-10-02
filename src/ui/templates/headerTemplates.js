window.headerTemplate = `<style>
                           @media screen and (max-width: {{WIDTH}}px) {
                             .menu__list{
                               display: block;
                             }
                             .links-container {
                               display: none;
                             }
                             .header__links-button{
                               display: block;
                             }

                             .open {
                               display: block !important;
                             }~
                           }
                         </style>
                         <div class="under-header"></div>
                         <div class="container header">
                           <header class="site-header">
                             <h1 class="site-title">{{TITLE}}</h1>
                             <button class="header__links-button">
                               <span class="header__links-button_icon"></span>
                               <span class="header__links-button_icon"></span>
                               <span class="header__links-button_icon"></span>
                             </button>
                             <div class="links-container">{{LINKS}}</div>
                           </header>
                           <div id="menu">
                             <ul class="menu__list">{{MENU}}</ul>
                           </div>
                         </div>`
window.linkTemplate = `<div class="link"><a href="{{HREF}}">{{TEXT}}</a></div>`
window.menuTemplate = `<li class="menu__link{{ACTIVEORNOT}}"><a href="{{HREF}}">{{TEXT}}</a></li>`