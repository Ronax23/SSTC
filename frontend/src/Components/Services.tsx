import SliderMac from '../assets/Reusable/SliderMac'
import HeaderReusable from '../assets/Reusable/HeaderReusable'
import BrandSection from '../assets/Reusable/BrandSection'
import CardsSec from '../assets/Reusable/CardsSec'
import {serviceCard} from"../../public/data.json"
import { Helmet } from 'react-helmet-async'
export default function Services() {
return (
   <>
    <Helmet>
           <title>Shiv Shakti Technocrates | VMC Manufacturer in Faridabad</title>
           <meta 
             name="description" 
             content="Shiv Shakti Technocrates is a manufacturer of lathe machines, horizontal boring machines and VMC machine job work based in Faridabad, Haryana since 2012." 
           />
           <meta name="keywords" content="lathe machine manufacturer Faridabad, horizontal boring machine, VMC job work, Shiv Shakti Technocrates" />
         </Helmet>
<HeaderReusable title="Services" image="/Components/16.jpg"/>
<CardsSec dynamicdat={serviceCard}/>
<BrandSection/>
<SliderMac />
   </>
  )
}
