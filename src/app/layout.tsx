import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import './globals.css'

const unbounded = localFont({
	src: [
		{
			path: '../../public/fonts/Unbounded-ExtraLight.ttf',
			weight: '100',
			style: 'normal',
		},
		{
			path: '../../public/fonts/Unbounded-Light.ttf',
			weight: '200',
			style: 'normal',
		},
		{
			path: '../../public/fonts/Unbounded-Regular.ttf',
			weight: '300',
			style: 'normal',
		},
		{
			path: '../../public/fonts/Unbounded-Medium.ttf',
			weight: '400',
			style: 'normal',
		},
		{
			path: '../../public/fonts/Unbounded-SemiBold.ttf',
			weight: '500',
			style: 'normal',
		},
		{
			path: '../../public/fonts/Unbounded-Bold.ttf',
			weight: '600',
			style: 'normal',
		},
		{
			path: '../../public/fonts/Unbounded-ExtraBold.ttf',
			weight: '700',
			style: 'normal',
		},
		{
			path: '../../public/fonts/Unbounded-Black.ttf',
			weight: '800',
			style: 'normal',
		},
	],
})

export const metadata: Metadata = {
	icons: {
		icon: [
			{ rel: 'icon', type: 'image/svg+xml', url: '/favicon/favicon.svg' },
			{
				rel: 'icon',
				type: 'image/png',
				sizes: '96x96',
				url: '/favicon/favicon-96x96.png',
			},
		],
		shortcut: '/favicon/favicon.ico',
		apple: '/favicon/apple-touch-icon.png',
	},
	manifest: '/favicon/site.webmanifest',
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html>
			<head>
				<Script
					id='yandex-metrika'
					strategy='afterInteractive'
					dangerouslySetInnerHTML={{
						__html: `
              (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}
                k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
              })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
              
              ym(102371490, "init", {
                clickmap:true,
                trackLinks:true,
                accurateTrackBounce:true,
                webvisor:true
              });
            `,
					}}
				/>
				<noscript>
					<div>
						<img
							src='https://mc.yandex.ru/watch/102371490'
							style={{ position: 'absolute', left: '-9999px' }}
							alt=''
						/>
					</div>
				</noscript>
			</head>
			<body className={unbounded.className}>{children}</body>
		</html>
	)
}
