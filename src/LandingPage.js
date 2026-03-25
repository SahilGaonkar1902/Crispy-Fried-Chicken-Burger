import React from 'react'
import { ChefHat, Leaf, Drumstick, Zap, Heart } from "lucide-react";

export default function LandingPage() {
  return (
  <div className="page">
        <div className="page_container">
          <div className="navbar">
            <div className="nav_container">
              <div className="nav_logo">
                <img className='logo' src="/img/logo_3.png" alt="Logo" />
              </div>
              <div className="nav_home"><a href="#home">Home</a></div>
              <div className="nav_about"><a href="#about">About</a></div>
              <div className="nav_contact"><a href="#contact">Contact</a></div>
            </div>
          </div>
          <div className="hero" id='home'>
            <div className="hero_container">
              <div className="hero_flex">
                <div className="hero_text">
                  <div className="h_text_con">
                    <div className="h_container">
                    <div className='h_1'>THE BEST</div><div className='h_2'>HOME-MADE</div><div className='h_3'>FRIED CHICKEN BURGERS?</div>
                    </div>
                    <div className="p_container">
                    <p className='p_txt'>ORDER RIGHT NOW AND ENJOY BEST OFFERS</p>
                    </div>
                    <button className='cta'>Know More</button>
                  </div>
                </div>
                <div className="hero_img">
                  <img className='burger_img' src="/img/burger_2.png" alt="Burger" />
                </div>
              </div>
            </div>
          </div>
          <div className="space"></div>
          <div className="about" id='about'>
            <div className="about_container">
              <h1 className='about_h1'>ABOUT</h1>
              <div className="carousel">
                <div className="slider">
                  <div className="cards">
                    <Drumstick className="icon_3"/>
                    <div className="card_ttl">
                      Crispy Perfection
                    </div>
                    <div className="card_p">
                      Our chicken is marinated with signature spices and fried to golden perfection,<br />delivering the perfect crunch in every bite.
                    </div>
                  </div>
                  <div className="cards">
                    <Leaf className="icon_2"/>
                    <div className="card_ttl">
                      Fresh Ingredients
                    </div>
                    <div className="card_p">
                      We use only fresh, high-quality ingredients —<br />from tender chicken to freshly baked buns —<br />ensuring every burger is rich in taste and goodness.
                    </div>
                  </div>
                  <div className="cards">
                    <ChefHat className="icon_1"/>
                    <div className="card_ttl">
                      Our Story
                    </div>
                    <div className="card_p">
                      Started with a simple goal<br />to serve crispy, juicy chicken burgers that taste like home.<br />Every bite reflects our passion for quality and flavor.
                    </div>
                  </div>
                  <div className="cards">
                    <Zap className="icon_4"/>
                    <div className="card_ttl">
                      Quick Delivery
                    </div>
                    <div className="card_p">
                      Hot, fresh, and delivered fast.<br />We make sure your cravings are satisfied without the wait.
                    </div>
                  </div>
                  <div className="cards">
                    <Heart className="icon_5"/>
                    <div className="card_ttl">
                      Made With Love
                    </div>
                    <div className="card_p">
                      Every burger is crafted with care and attention,<br />giving you that homemade feeling with restaurant-quality taste.
                    </div>
                  </div>
                </div>
                <div className="slider">
                  <div className="cards">
                    <Drumstick className="icon_3"/>
                    <div className="card_ttl">
                      Crispy Perfection
                    </div>
                    <div className="card_p">
                      Our chicken is marinated with signature spices and fried to golden perfection,<br />delivering the perfect crunch in every bite.
                    </div>
                  </div>
                  <div className="cards">
                    <Leaf className="icon_2"/>
                    <div className="card_ttl">
                      Fresh Ingredients
                    </div>
                    <div className="card_p">
                      We use only fresh, high-quality ingredients —<br />from tender chicken to freshly baked buns —<br />ensuring every burger is rich in taste and goodness.
                    </div>
                  </div>
                  <div className="cards">
                    <ChefHat className="icon_1"/>
                    <div className="card_ttl">
                      Our Story
                    </div>
                    <div className="card_p">
                      Started with a simple goal<br />to serve crispy, juicy chicken burgers that taste like home.<br />Every bite reflects our passion for quality and flavor.
                    </div>
                  </div>
                  <div className="cards">
                    <Zap className="icon_4"/>
                    <div className="card_ttl">
                      Quick Delivery
                    </div>
                    <div className="card_p">
                      Hot, fresh, and delivered fast.<br />We make sure your cravings are satisfied without the wait.
                    </div>
                  </div>
                  <div className="cards">
                    <Heart className="icon_5"/>
                    <div className="card_ttl">
                      Made With Love
                    </div>
                    <div className="card_p">
                      Every burger is crafted with care and attention,<br />giving you that homemade feeling with restaurant-quality taste.
                    </div>
                  </div>
                </div>
                <div className="slider">
                  <div className="cards">
                    <Drumstick className="icon_3"/>
                    <div className="card_ttl">
                      Crispy Perfection
                    </div>
                    <div className="card_p">
                      Our chicken is marinated with signature spices and fried to golden perfection,<br />delivering the perfect crunch in every bite.
                    </div>
                  </div>
                  <div className="cards">
                    <Leaf className="icon_2"/>
                    <div className="card_ttl">
                      Fresh Ingredients
                    </div>
                    <div className="card_p">
                      We use only fresh, high-quality ingredients —<br />from tender chicken to freshly baked buns —<br />ensuring every burger is rich in taste and goodness.
                    </div>
                  </div>
                  <div className="cards">
                    <ChefHat className="icon_1"/>
                    <div className="card_ttl">
                      Our Story
                    </div>
                    <div className="card_p">
                      Started with a simple goal<br />to serve crispy, juicy chicken burgers that taste like home.<br />Every bite reflects our passion for quality and flavor.
                    </div>
                  </div>
                  <div className="cards">
                    <Zap className="icon_4"/>
                    <div className="card_ttl">
                      Quick Delivery
                    </div>
                    <div className="card_p">
                      Hot, fresh, and delivered fast.<br />We make sure your cravings are satisfied without the wait.
                    </div>
                  </div>
                  <div className="cards">
                    <Heart className="icon_5"/>
                    <div className="card_ttl">
                      Made With Love
                    </div>
                    <div className="card_p">
                      Every burger is crafted with care and attention,<br />giving you that homemade feeling with restaurant-quality taste.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="space"></div>
          <div className="contact" id='contact'>
            <div className="con_container">
              <div className="footer_flex">
                <div className="slogan">
                  <img className='slogan_logo' src="/img/logo_3.png" alt="Logo" />
                  <p>Serving crispy chicken burgers<br /> made with love.</p>
                </div>
                <div className="ft_info">
                  <div className="ft_ttl">Contact Us:</div>
                  <img className="icon" src="/img/pin.png" alt="" /> Pune, Maharashtra<br />
                  <img className="icon" src="/img/phone.png" alt="" /> +91 98765 43210<br />
                  <img className="icon" src="/img/email.png" alt="" /> hello@delicious.com
                </div>
                <div className="ft_info">
                  <div className="ft_ttl">Social Links:</div>
                  <img className="icon" src="/img/ig.png" alt="" /> Instagram<br />
                  <img className="icon" src="/img/wp.png" alt="" /> WhatsApp<br />
                  <img className="icon" src="/img/tw.png" alt="" /> Twitter<br />
                  <img className="icon" src="/img/yt.png" alt="" /> Youtube
                </div>
                <div className="ft_info">
                  <div className="ft_ttl">Hours Avail:</div>
                  <img className="icon" src="/img/time.png" alt="" /> 
                  Mon-Fri: 10 AM - 11 PM<br />
                  Sat-Sun: 9 AM - 12 AM
                </div>
              </div>
              <div className="tm">
                © 2026 DELICIOUS. All Rights Reserved.
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}
