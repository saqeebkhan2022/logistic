import {site,services,industries} from '@/lib/content';
export const dynamic='force-static';
export default function sitemap(){return ['', '/services','/industries','/business-centre','/about','/contact',...services.map(x=>'/services/'+x.slug),...industries.map(x=>'/industries/'+x.slug)].map(path=>({url:site.url+path+'/',changeFrequency:path?'monthly':'weekly',priority:path ? 0.7 : 1}))}
