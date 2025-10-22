import React from 'react';

type IconProps = {
  name: 'jordan' | 'swoosh' | 'heart' | 'bag' | 'search' | 'menu' | 'close' | 'trash' | 'twitter' | 'facebook' | 'youtube' | 'instagram';
  className?: string;
};

export const Icon: React.FC<IconProps> = ({ name, className = 'w-6 h-6' }) => {
  // Fix: Replaced JSX.Element with React.ReactElement to fix "Cannot find namespace 'JSX'" error.
  const icons: { [key in IconProps['name']]: React.ReactElement } = {
    jordan: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C8.686 0 6 2.686 6 6c0 1.933.906 3.683 2.344 4.813L6 24h3.375l2.063-7.5 2.125 7.5H18l-2.344-13.188C17.094 9.683 18 7.933 18 6c0-3.314-2.686-6-6-6zm0 3c1.657 0 3 1.343 3 3s-1.343 3-3 3-3-1.343-3-3 1.343-3 3-3z"/>
      </svg>
    ),
    swoosh: (
      <svg className={className} viewBox="0 0 24 9" fill="currentColor">
        <path d="M23.63,1.43c-3.23-.9-6.83,0-10.38,2.05C9.7,5.53,6.3,7.6,0,8.35c.46.22,1.06.4,1.8.52,3.42.53,6.72-1.28,9.7-3.53C14.73,3.2,18.06,1.48,22.1,1.5c.33,0,.66,0,.98.05.2.03.4.05.6.08,0,0,0-.05,0-.08,0,0,0-.1,0-.13,0-.08-.08-.13-.15-.18Z"/>
      </svg>
    ),
    heart: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    bag: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    ),
    search: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
    ),
    menu: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
    ),
    close: (
       <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
       </svg>
    ),
    trash: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
      </svg>
    ),
    twitter: <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M22.46 6c-.77.35-1.6.58-2.46.67.88-.53 1.56-1.37 1.88-2.38-.83.49-1.74.85-2.7 1.03A4.26 4.26 0 0016.31 4c-2.35 0-4.26 1.91-4.26 4.26 0 .34.04.67.11.98C8.28 9.09 5.16 7.38 3.06 4.79c-.34.58-.53 1.27-.53 2.01 0 1.48.75 2.78 1.9 3.55-.7-.02-1.36-.21-1.93-.53v.05c0 2.07 1.47 3.8 3.42 4.19-.36.1-.73.15-1.12.15-.27 0-.54-.03-.8-.08.54 1.69 2.1 2.93 3.96 2.96-1.46 1.14-3.3 1.82-5.3 1.82-.34 0-.68-.02-1.02-.06 1.89 1.21 4.14 1.92 6.56 1.92 7.88 0 12.2-6.54 12.2-12.2 0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"></path></svg>,
    facebook: <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89H8.207v-2.99h2.231v-2.28c0-2.209 1.334-3.422 3.33-3.422.95 0 1.9.167 1.9.167v2.54h-1.29c-1.09 0-1.45.648-1.45 1.385v1.65h2.82l-.44 2.99h-2.38v7.008C18.343 21.128 22 16.991 22 12z"></path></svg>,
    youtube: <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg>,
    instagram: <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.85-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.149-3.227 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0 1.802c-3.147 0-3.506.01-4.73.067-2.585.117-3.948 1.482-4.066 4.066-.057 1.224-.067 1.583-.067 4.73s.01 3.506.067 4.73c.117 2.583 1.482 3.948 4.066 4.066 1.224.057 1.583.067 4.73.067s3.506-.01 4.73-.067c2.583-.118 3.948-1.483 4.066-4.066.057-1.224.067-1.583.067-4.73s-.01-3.506-.067-4.73c-.118-2.584-1.483-3.948-4.066-4.066-1.224-.057-1.583-.067-4.73-.067zm0 2.882a5.155 5.155 0 100 10.31 5.155 5.155 0 000-10.31zm0 8.508a3.353 3.353 0 110-6.706 3.353 3.353 0 010 6.706zm6.15-8.31a1.24 1.24 0 100 2.48 1.24 1.24 0 000-2.48z"></path></svg>,
  };
  return icons[name] || <div>Icon not found</div>;
};