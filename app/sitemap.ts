import { MetadataRoute } from "next";


export default function sitemap():MetadataRoute.Sitemap {


return [

{
url:"https://your-domain.com",
lastModified:new Date(),
},

{
url:"https://your-domain.com/shop",
lastModified:new Date(),
},

{
url:"https://your-domain.com/about",
lastModified:new Date(),
},

{
url:"https://your-domain.com/contact",
lastModified:new Date(),
},


];


}