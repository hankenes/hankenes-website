import Footer from '../../components/Footer';
import Reveal from '../../components/Reveal';
import GradientBand from '../../components/GradientBand';
import SiteHeader from '../../components/SiteHeader';
import TestimonialsCarousel from '../../components/TestimonialsCarousel';
import {
  RiWhatsappLine,
  RiInstagramLine,
  RiLinkedinBoxLine,
} from '@remixicon/react';
import './GetInvolved.css';

const WHATSAPP_URL = 'https://chat.whatsapp.com/L18UQlZz8SxGjlIcU5t7al';
const INSTAGRAM_URL = 'https://www.instagram.com/hanken.es/';
const LINKEDIN_URL = 'https://fi.linkedin.com/company/hankenes';

export const metadata = { title: 'Get involved - HankenES' };

export default function GetInvolvedPage() {
  return (
    <div className="page get-involved">
      <SiteHeader />
      <Reveal>
        <main className="get-involved__main">
          <h4 className="get-involved__title">
            HOW DO I GET <span className="get-involved__title-red">INVOLVED?</span>
          </h4>
          <p className="get-involved__sub">
            Everyone has something to bring to the table. Whether you want to put your skills to use, pick up new ones, or just be part of a community that backs big ideas. This is where it starts. Explore the ways to get involved below.
          </p>
          <Reveal delay={0.1}>
            <div className="get-involved__cards">
              <div className="get-involved__card">
                <h6 className="get-involved__card-title">TEAM MEMBER</h6>
                <p className="get-involved__card-body">
                  Each year the board recruits new team members. The next recruitment period will be in the beginning of 2027.
                </p>
              </div>
              <div className="get-involved__card">
                <h6 className="get-involved__card-title">WHATSAPP COMMUNITY</h6>
                <p className="get-involved__card-body">
                  Join this community if you want to stay up to date with all events and get early access to tickets.
                </p>
              </div>
            </div>

            <div className="get-involved__socials-row">
              <a className="get-involved__social-link hover-grow" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Join WhatsApp community">
                <RiWhatsappLine size={72} aria-hidden="true" />
              </a>
              <a className="get-involved__social-link hover-grow" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram">
                <RiInstagramLine size={72} aria-hidden="true" />
              </a>
              <a className="get-involved__social-link hover-grow" href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <RiLinkedinBoxLine size={72} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <TestimonialsCarousel />
        </main>
      </Reveal>
      <section className="get-involved__finale">
        <GradientBand />
        <div className="get-involved__finale-content">
          <Footer transparent />
        </div>
      </section>
    </div>
  );
}