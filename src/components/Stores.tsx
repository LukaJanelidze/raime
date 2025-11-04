import React, { useEffect, useRef } from 'react';
import { storesData } from './../StoresData';
import { Link } from 'react-router-dom';
import { FiMenu } from 'react-icons/fi';
import './Stores.css';

const Stores: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragOffsetY = useRef(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const thumb = thumbRef.current;
    const scrollWrapper = scrollWrapperRef.current;

    const updateThumb = () => {
      if (!wrapper || !thumb) return;
      const scrollTop = wrapper.scrollTop;
      const scrollHeight = wrapper.scrollHeight;
      const clientHeight = wrapper.clientHeight;

      const thumbHeight = Math.max((clientHeight / scrollHeight) * clientHeight, 30);
      const top = (scrollTop / (scrollHeight - clientHeight)) * (clientHeight - thumbHeight);

      thumb.style.height = `${thumbHeight}px`;
      thumb.style.top = `${top}px`;
    };

    const handleScroll = () => updateThumb();
    wrapper?.addEventListener('scroll', handleScroll);
    updateThumb();

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current || !wrapper || !thumb || !scrollWrapper) return;

      const wrapperRect = wrapper.getBoundingClientRect();
      const wrapperBounds = scrollWrapper.getBoundingClientRect();

      if (
        e.clientX < wrapperBounds.left ||
        e.clientX > wrapperBounds.right ||
        e.clientY < wrapperBounds.top ||
        e.clientY > wrapperBounds.bottom
      ) {
        isDragging.current = false;
        document.body.classList.remove('disable-select');
        return;
      }

      const thumbHeight = thumb.offsetHeight;
      let newTop = e.clientY - wrapperRect.top - dragOffsetY.current;

      const maxTop = wrapper.clientHeight - thumbHeight;
      newTop = Math.max(0, Math.min(maxTop, newTop));

      const scrollRatio = newTop / maxTop;
      wrapper.scrollTop = scrollRatio * (wrapper.scrollHeight - wrapper.clientHeight);
    };

    const handleMouseUp = () => {
      isDragging.current = false;
      document.body.classList.remove('disable-select');
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    const handleMouseDown = (e: React.MouseEvent) => {
      if (!thumb || !wrapper) return;
      isDragging.current = true;
      dragOffsetY.current = e.clientY - thumb.getBoundingClientRect().top;
      document.body.classList.add('disable-select');
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    };

    const handleTrackClick = (e: Event) => {
      if (!wrapper || !thumb) return;

      const track = e.currentTarget as HTMLDivElement;
      const trackRect = track.getBoundingClientRect();
      const clickY = (e as MouseEvent).clientY - trackRect.top;

      // Prevent jump if clicking on thumb
      if (
        clickY >= thumb.offsetTop &&
        clickY <= thumb.offsetTop + thumb.offsetHeight
      ) {
        return;
      }

      const scrollRatio = clickY / track.clientHeight;
      const newScrollTop = scrollRatio * (wrapper.scrollHeight - wrapper.clientHeight);
      wrapper.scrollTop = newScrollTop;
    };

    const track = document.querySelector('.custom-scrollbar');
    track?.addEventListener('click', handleTrackClick);
    thumb?.addEventListener('click', (e) => e.stopPropagation());
    thumb?.addEventListener('mousedown', handleMouseDown as any);

    return () => {
      wrapper?.removeEventListener('scroll', handleScroll);
      track?.removeEventListener('click', handleTrackClick);
    };
  }, []);

  return (
    <div className="stores-container">
      <div className="stores-title-section">
        <h1>მაღაზიები</h1>
        <hr className="stores-hr" />
      </div>

      <div className="stores-scroll-wrapper" ref={scrollWrapperRef}>
        <div className="stores-wrapper" ref={wrapperRef}>
          <Link to="/stores" className="more-stores">
            <div className="more-stores-three-lines">
              <FiMenu />
            </div>
            <div className="more-stores-title">მეტი</div>
          </Link>

          {storesData.map((store) => (
            <Link to={`/store/${store.id}`} key={store.id} className="store-item-link">
              <div
                className="store-item"
                style={{ backgroundImage: `url(${store.image})` }}
              >
                <div className="store-title">{store.title}</div>
              </div>
            </Link>
          ))}
        </div>

        <div className="custom-scrollbar">
          <div className="custom-scrollbar-thumb" ref={thumbRef}></div>
        </div>
      </div>
    </div>
  );
};

export default Stores;
