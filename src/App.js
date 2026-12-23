import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import './styles/App.css';
import './styles/Projects2.css'
import ReactModal from 'react-modal';
import IntroModal from './IntroModal';
import ImageModal from './ImageModal';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import emailjs from '@emailjs/browser';
import Aboutme from './Aboutme';
import { liveProjects, archivedProjects } from './utils/projects';



const Section = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2em;
  background:  ${(props) => props.bgColor ? props.bgColor : null      
    }
`;


function App() {
  // email
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_08qlxca', 'template_4io7fxn', form.current, {
        publicKey: process.env.REACT_APP_JS_KEY
      })
      .then(
        () => {
          console.log('SUCCESS!');
          alert('メッセージを送りました☺️');
          window.location.reload();
        },
        (error) => {
          console.log('FAILED...', error);
        },
      );
  };


  const h1 = useRef();
  const nav = useRef();
  const [scrollY, setScrollY] = useState(0); //스크롤 위치 상태
  const [intro, setIntro] = useState({ })
  const [project, setProject] = useState()
  const [images, setImages] = useState([]) 
  const [video, setVideo] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 450);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 450);
    };
    window.addEventListener("resize", handleResize);
    // 초기 렌더링 시 체크
    handleResize();
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);


  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY); 
    };

    window.addEventListener('scroll', handleScroll); 

    return () => {
      window.removeEventListener('scroll', handleScroll); // 컴포넌트 언마운트 시 이벤트 리스너 제거
    };
  }, []); 

  // main
  useEffect(() => {
    if (scrollY > 100) {
      h1.current.classList.remove('visible')
      nav.current.classList.remove('visible')
    } else {
      h1.current.classList.add('visible');
      nav.current.classList.add('visible')
    }


  }, [scrollY]); 


   const [modalOpen, setModalOpen] = useState(false)
   const [featured, setFeatured] = useState(null);

 

  return (
    <div className='wrap'>
      <nav ref={nav} className="fixed-navbar">
        <ul>
          <li><a href="#main">HOME</a></li>
          <li><a href="#about">ABOUT ME</a></li>
          <li><a href="#projects">PROJECTS</a></li>
          <li><a href="#contact">CONTACT ME</a></li>
        </ul>
      </nav>
      <Section id='main'className='main-section'>
        <div className="main">
           <h1 ref={h1}>WELCOME<br />I'M HYONI</h1>
        </div>
      </Section>
      <Section id='about' bgColor='rgb(255, 255, 255, 1)' className='pro-section' >
        <Aboutme />
      </Section>
      <Section id='projects' className='pro-section'>
          <h2>PROJECTS</h2>
          <div className="live-grid">
            {liveProjects.map(item => (
              <button key={item.url} type="button" style={{ backgroundColor: item.color }}
                aria-label={item.title} onClick={() => setFeatured(item)}>
                {item.detailId ? <img className="game-cover" src={item.image} alt="" /> : (
                  <>
                    <span className="monitor"><img src={item.image} alt="" /></span>
                    <span className="cover-title"><small>{item.caption}</small>{item.title}</span>
                  </>
                )}
              </button>
            ))}
          </div>
          {featured && (
            <ReactModal isOpen onRequestClose={() => setFeatured(null)} ariaHideApp={false}
              contentLabel={featured.title} className="featured-detail" overlayClassName="featured-overlay">
              <button className="featured-close" onClick={() => setFeatured(null)} aria-label="閉じる">×</button>
              <img src={featured.image} alt="" />
              <h2>{featured.title}</h2>
              <p>{featured.description}</p>
              <small>{featured.stack}</small>
              <a href={featured.url} target="_blank" rel="noopener noreferrer">サイトを見る ↗</a>
              {featured.detailId && (
                <button onClick={() => { setProject(featured.detailId); setFeatured(null); setModalOpen(true); }}>
                  制作時の画面を見る
                </button>
              )}
            </ReactModal>
          )}
          <h2>ARCHIVE</h2>
          <div className="pro-grid" role="group" aria-label="過去のプロジェクト">
            {archivedProjects.map((project) => (
              <button type="button" key={project.id} onClick={() => { setModalOpen(true); setProject(project.id); }}>
                <img src={project.image} alt={project.title} />
                <span>
                  <small>{project.description}</small>
                  <span>{project.title}</span>
                </span>
              </button>
            ))}
          </div>
        </Section>
        
      

      <Section id='contact' bgColor='rgb(255, 255, 255, 1)' className='pro-section'>
        <div className='contact-flex'> 
          <div className='contact-content'>
            <img src='/portfolio/images/kims.png' alt='contactme' />
            <h2>Thank you for watching!</h2>
            <div>
            ポートフォリオをご覧いただき、ありがとうございます。<br/>
            新しい環境で学び続け、さらなるスキルアップを目指しています。<br/>
            どうぞよろしくお願いします。
          </div>
          </div>
          <form ref={form} onSubmit={sendEmail} className='mail-content'>
             <label>NAME</label><br/>
             <input type="text" name="name" /><br/>
             <label>EMAIL</label><br/>
             <input type="email" name="email" />
             <label>MESSAGE</label>
             <textarea name="message" />
             <input className='mail-btn' type="submit" value="SEND" />     
           </form>
        </div>
       
      </Section>
        <footer className='footer'>
          <div>
            <p>Copyright © 2025 HYONI. All rights reserved.</p>
          </div>
        </footer>
      
        
      {
        modalOpen?
        <ReactModal
        isOpen={true}
            ariaHideApp={false}
            onRequestClose={() => {setModalOpen(false); setVideo(false)}}
            style={{
              overlay: {
                position: 'fixed',
                borderRadius : 10,
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0,0,0, 0.6)'
              },
              content: {
                position: 'absolute',
                width: '87vw',
                maxWidth:'1200px',
                minHeight: '77vh',
                // maxHeight : '800px',
                maxheight:'auto',
                top: '10%',
                left: '8%',
                right: '10%',
                bottom: '50%',
                border: '1px solid #ccc',
                background: '#fff',
                overflow: 'auto',
                WebkitOverflowScrolling: 'touch',
                borderRadius: '4px',
                outline: 'none',
              }
            }}
            >
              <div className='modal-wrap'>
                <div>
                <IntroModal intro={intro} setIntro={setIntro} project={project}/>
                </div>
                <div>
                <ImageModal images={images} setImages={setImages} project={project} video={video} setVideo={setVideo}/>
                </div>
              </div>

        </ReactModal>
        :
        null
      }

     
    </div>
  );
}

export default App;

