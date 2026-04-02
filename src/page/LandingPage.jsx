 import React from 'react';
import Header from '../Components/Header';
import Card from '../Components/Card';
import Footer from '../Components/Footer';
import Input from '../Components/Input';
import Image from '../Components/Image';
import Navigations from '../Components/Navigations';

function LandingPage() {
  return (
    <div>
      <Header 
        title="TOHEEB" 
        hometext="Explore" 
        AboutText="Do more"
      /> 
        <Header 
        title="AZEEZ" 
        hometext="Explore" 
        AboutText="Do more"
      /> 
        <Header 
        title="AKIN" 
        hometext="Explore" 
        AboutText="Do more"
      /> 
      <Card  
      title="Cloth"
      text="From Toheeb"
      />
       <Card  
      title="Slippers"
      text="From Toheeb"
      />
       <Card  
      title="Shpe"
      text="From Toheeb"
      />
      <Footer
      companyName="TOHEEB LIMITED"
      />
      <Footer
      companyName="AZEEZ LIMITED"
      />
      <Footer
      companyName="AKIN LIMITED"
      />
      <Input  
      placeholder="Input UserName"
      />
      <Input  
      placeholder="Input PassWord"
      />
      <Input  
      placeholder="Type in your credentials "
      />
      <Image  
      src="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTY-r19jAE2CNyynoFGBOHuogGTOJed0-unFYldSPJq8CkVoMsYlTfw4Ft0mfgtYRKuPmA_IxKzACOZ2nc"/>

            <Image  
      src="https://ichef.bbci.co.uk/ace/standard/981/cpsprodpb/5c38/live/16192430-f5ef-11ef-bd6e-cd71c2e1454a.jpg"/>
      
            <Image  
      src="https://cdn.britannica.com/35/238335-050-2CB2EB8A/Lionel-Messi-Argentina-Netherlands-World-Cup-Qatar-2022.jpg"/>

        <Navigations 
        logoText="AZEEZ" 
        link1="Home" 
        link2="Destinations" 
        link3="About" 
        rightText="Login"
      />
             <Navigations 
        logoText="TOHEEB" 
        link1="Home" 
        link2="Destinations" 
        link3="About" 
        rightText="Login"
      />
             <Navigations 
        logoText="AKIN" 
        link1="Home" 
        link2="Destinations" 
        link3="About" 
        rightText="Login"
      />
    </div>
  );
}

export default LandingPage;

