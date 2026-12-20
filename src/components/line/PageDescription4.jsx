import React from 'react'
import ArrowLink from '../ArrowLink'
import { useAppContext } from '@/utils/appContext'

export default function PageDescription4({ info, link, className, animateName,shadow }) {
  const{locale}=useAppContext()

  return (
    <div className={`${animateName + 'Container'} fixed w-full md:w-1/2 lg:w-[40%] 2xl:w-1/3 text-foreground visible opacity-100 ${className ? className : ''}`}>
      <div className={`${animateName + 'Inner'}  `}>
        <h2 className={`${animateName} font-serif font-semibold text-3xl lg:text-5xl invisible  opacity-0 ${shadow ? 'drop-shadow-[0_0px_10px_#000000FF] whitespace-nowrap  md:drop-shadow-[0_0px_20px_#000000FF] ' : ''}`} ><span className={`bg-blackWhite text-transparent bg-clip-text`}>{info?.title?.[locale] || info?.title?.en || ''}</span></h2>
        <p className={`${animateName} whitespace-pre-line font-sans font-normal my-3 px-4 md:px-0 invisible opacity-0 bg-blackWhite text-base text-transparent bg-clip-text drop-shadow-[0_0px_10px_#000000FF]`}>{info?.text?.[locale] || info?.text?.en || ''}</p>
        <ArrowLink arrowClassName={`text-foreground`} containerClass='' className={`${animateName} pl-[1.5rem] invisible opacity-0 bg-blackWhite text-transparent bg-clip-text `} text={info?.linkText?.[locale] || info?.linkText?.en || ''} to={info?.linkUrl||''} inText tabIndex='0' />
      </div>
    </div>
  )
}
