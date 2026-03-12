 export const CDN_URL = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"
 export const  LOGO_URL = "https://cdn.dribbble.com/userupload/28890089/file/original-8c45bcc9f43685cbdf7608d1080941a6.jpg?resize=1024x769&vertical=center";
 export const MENU_API = (resId) =>  "https://api.allorigins.win/raw?url=" +
      encodeURIComponent(`https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.99740&lng=79.00110&restaurantId=${resId}&submitAction=ENTER`)