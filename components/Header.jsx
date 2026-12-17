'use client';
import {useEffect,useState} from 'react';
import {Brand,Button} from './UI';
import Icon from './Icon';
import {site} from '@/lib/content';
export default function Header(){
 const [scrolled,setScrolled]=useState(false),[open,setOpen]=useState(false),[dropdown,setDropdown]=useState(false);
 useEffect(()=>{const change=()=>setScrolled(window.scrollY>40 || window.location.pathname!=='/');change();window.addEventListener('scroll',change,{passive:true});return()=>window.removeEventListener('scroll',change)},[]);
 useEffect(()=>{const fn=e=>{if(e.key==='Escape'){setOpen(false);setDropdown(false)}};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)},[]);
 const close=()=>{setOpen(false);setDropdown(false)};
 return <header className={'header '+(scrolled?'header-solid':'')}><div className="nav-inner"><Brand/><button className="menu-toggle" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}><Icon name={open?'X':'Menu'}/></button>
 <nav aria-label="Main navigation" className={open?'nav-links nav-open':'nav-links'}>
 <div className="nav-dropdown"><button className="nav-trigger" aria-expanded={dropdown} onClick={()=>setDropdown(!dropdown)}>Services <Icon name="ChevronDown" size={16}/></button>{dropdown&&<div className="dropdown"><a href="/services/" onClick={close}>All services</a><a href="/#advanced" onClick={close}>Advanced services</a><a href="/#facility" onClick={close}>Mafraq facility</a></div>}</div>
 <a href="/industries/" onClick={close}>Industries</a><a href="/business-centre/" onClick={close}>Business centre</a><a href="/about/" onClick={close}>About us</a><a href="/contact/" onClick={close}>Contact</a><a className="mobile-quote" href="/#quote" onClick={close}>Get a quote</a></nav>
 <div className="nav-actions"><a className="nav-phone" href={'tel:'+site.tel}><Icon name="Phone" size={17}/>{site.phone}</a><Button href="/#quote">Get a quote</Button></div></div></header>
}
