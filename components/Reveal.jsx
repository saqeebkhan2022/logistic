'use client';
import {useEffect} from 'react';
export default function Reveal(){useEffect(()=>{if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const elements=document.querySelectorAll('.reveal');const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.08});elements.forEach(el=>{el.classList.add('will-reveal');obs.observe(el)});return()=>obs.disconnect()},[]);return null}
