import type {Metadata} from 'next';
import {publicOrigin} from '@/lib/http';
import '@fontsource-variable/manrope';
import '@fontsource-variable/playfair-display';
import './style.css';
import './(public)/estimate.css';

export const metadata:Metadata={
  metadataBase:new URL(publicOrigin()),
  title:{default:'JK Construction & Promoters | Construction & Civil Engineering in Thirubuvanam',template:'%s | JK Construction & Promoters'},
  icons:{
    icon:[
      {url:'/favicon.ico',sizes:'48x48'},
      {url:'/icon-48.png',sizes:'48x48',type:'image/png'},
      {url:'/icon-192.png',sizes:'192x192',type:'image/png'},
    ],
    shortcut:'/favicon.ico',
    apple:[{url:'/apple-touch-icon.png',sizes:'180x180',type:'image/png'}],
  },
  description:'JK Construction & Promoters — Trusted residential & commercial construction, interior design, planning & design, and real estate solutions in Thirubuvanam, Thanjavur Dt.',
  keywords:[
    'JK Construction & Promoters',
    'JK Construction',
    'jkconstructionpromoters',
    'Thirubuvanam construction',
    'construction in Thirubuvanam',
    'building contractors in Thanjavur',
    'civil engineers Thirubuvanam',
    'house construction Thirubuvanam',
    'real estate solutions Thirubuvanam',
    'Delta District construction',
  ],
  openGraph:{
    siteName:'JK Construction & Promoters',
    locale:'en_IN',
    type:'website',
    url:publicOrigin(),
  },
};

export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en-IN"><body><a className="skip" href="#main">Skip to content</a>{children}</body></html>;
}
