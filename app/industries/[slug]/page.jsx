import {notFound} from 'next/navigation';import {Detail} from '@/components/InnerPages';import {industries as items} from '@/lib/content';
export const dynamicParams=false;
export function generateStaticParams(){return items.map(item=>({slug:item.slug}))}
export async function generateMetadata({params}){const {slug}=await params;const item=items.find(x=>x.slug===slug);if(!item)return {};return {title:item.title+' in Abu Dhabi',description:item.summary,alternates:{canonical:'/industries/'+slug+'/'},openGraph:{title:item.title,description:item.summary,images:[{url:'/images/'+item.image+'.webp'}]}}}
export default async function Page({params}){const {slug}=await params;const item=items.find(x=>x.slug===slug);if(!item)notFound();return <Detail item={item} type="industries" others={items}/>}
