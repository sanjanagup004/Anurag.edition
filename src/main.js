// General UI Interactions
    const menuBtn = document.getElementById('menuBtn');
    const navlinks = document.getElementById('navlinks');
    menuBtn.addEventListener('click', () => {
      const open = navlinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? '×' : '☰';
    });
    navlinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navlinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.textContent = '☰';
    }));

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    document.getElementById('year').textContent = new Date().getFullYear();

    const glow = document.querySelector('.cursor-glow');
    window.addEventListener('pointermove', e => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    }, { passive: true });

    // Pure White SVG Icons for Mute/Unmute
    const muteSVG = `<svg viewBox="0 0 24 24" width="24" height="24" fill="white" style="filter: drop-shadow(0px 2px 4px rgba(0,0,0,0.6));"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>`;
    const unmuteSVG = `<svg viewBox="0 0 24 24" width="24" height="24" fill="white" style="filter: drop-shadow(0px 2px 4px rgba(0,0,0,0.6));"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`;

    // Handle Main Project Video Mute Toggle (Completely Independent - Vimeo)
    const mainProjectIframe = document.getElementById('main-project-video');
    const mainMuteBtn = document.getElementById('main-mute-btn');
    if (mainProjectIframe && mainMuteBtn) {
        const mainPlayer = new Vimeo.Player(mainProjectIframe);
        let isMainMuted = false;
        mainPlayer.setVolume(0.5).catch(() => {});
        mainPlayer.setMuted(false).catch(() => {});
        mainMuteBtn.innerHTML = unmuteSVG;

        mainMuteBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            isMainMuted = !isMainMuted;
            mainPlayer.setMuted(isMainMuted).catch(() => {});
            if (!isMainMuted) {
                mainPlayer.setVolume(0.5).catch(() => {});
            }
            mainMuteBtn.innerHTML = isMainMuted ? muteSVG : unmuteSVG;
        });
    }

    // Infinite Auto-Scrolling Carousel Logic
    (function initCarousel() {
        const track = document.getElementById('carouselTrack');
        const wrapper = document.getElementById('carouselWrapper');
        const originalReels = Array.from(track.children);
        const numOriginals = originalReels.length;

        // Global Mute State for Reels (Default: audio OFF. True means audio IS playing on hover)
        let isGlobalAudioON = true;

        // 1. DUPLICATE REELS FOR INFINITE LOOP
        for (let i = 0; i < 3; i++) {
            originalReels.forEach(reel => {
                let clone = reel.cloneNode(true);
                track.appendChild(clone);
            });
        }

        let isDragging = false;
        let isHovering = false;
        let startPos = 0;
        let currentTranslate = 0;
        let previousTranslate = 0;
        let animationID;
        let singleSetWidth = 0;
        const AUTO_SCROLL_SPEED = 1;

        function calculateDimensions() {
            const currentItems = Array.from(track.children);
            const itemWidthWithGap = currentItems[1].offsetLeft - currentItems[0].offsetLeft;
            singleSetWidth = itemWidthWithGap * numOriginals;
            
            if (currentTranslate === 0) {
                currentTranslate = -singleSetWidth;
                previousTranslate = currentTranslate;
            }
        }

        function animate() {
            if (!isDragging && !isHovering) {
                currentTranslate -= AUTO_SCROLL_SPEED;
            }

            if (currentTranslate <= -(singleSetWidth * 2)) {
                currentTranslate += singleSetWidth;
                previousTranslate += singleSetWidth;
            } else if (currentTranslate >= 0) {
                currentTranslate -= singleSetWidth;
                previousTranslate -= singleSetWidth;
            }

            track.style.transform = `translateX(${currentTranslate}px)`;
            animationID = requestAnimationFrame(animate);
        }

        function dragStart(e) {
            isDragging = true;
            startPos = getPositionX(e); 
        }

        function drag(e) {
            if (!isDragging) return;
            const currentPosition = getPositionX(e);
            const distanceMoved = currentPosition - startPos; 
            currentTranslate = previousTranslate + distanceMoved;
            
            if (currentTranslate <= -(singleSetWidth * 2)) {
                currentTranslate += singleSetWidth;
                previousTranslate += singleSetWidth;
                startPos = currentPosition; 
            } else if (currentTranslate >= 0) {
                currentTranslate -= singleSetWidth;
                previousTranslate -= singleSetWidth;
                startPos = currentPosition; 
            }
        }

        function dragEnd() {
            isDragging = false;
            previousTranslate = currentTranslate;
        }

        function getPositionX(event) {
            return event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
        }

        wrapper.addEventListener('wheel', (e) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
                e.preventDefault();
                currentTranslate -= e.deltaX;
                previousTranslate = currentTranslate;
            }
        }, { passive: false });

        wrapper.addEventListener('mousedown', dragStart);
        window.addEventListener('mousemove', drag);
        window.addEventListener('mouseup', dragEnd);
        wrapper.addEventListener('mouseleave', () => { if (isDragging) dragEnd(); });

        wrapper.addEventListener('touchstart', dragStart, { passive: true });
        window.addEventListener('touchmove', drag, { passive: true });
        window.addEventListener('touchend', dragEnd);

        window.addEventListener('resize', calculateDimensions);
        
        setTimeout(() => {
            calculateDimensions();
            animate();
            setupReelInteractivity();
        }, 100);

        // 2. SETUP REEL HOVER, AUDIO & MUTE BUTTON LOGIC (Vimeo)
        function setupReelInteractivity() {
            document.querySelectorAll('.reel').forEach(reel => {
                const iframe = reel.querySelector('iframe');
                const muteBtn = reel.querySelector('.reel-mute-btn');
                let player = null;

                if (iframe) {
                    player = new Vimeo.Player(iframe);
                    player.setVolume(0.5).catch(() => {});
                    player.setMuted(false).catch(() => {});
                    player.play().catch(() => {});
                }
                if (muteBtn) {
                    muteBtn.innerHTML = unmuteSVG;
                }

                // Hover (Turn on audio if global state allows)
                reel.addEventListener('mouseenter', () => {
                    isHovering = true;
                    if (player) {
                        player.play().catch(() => {});
                        player.setMuted(false).catch(() => {});
                        player.setVolume(1.0).catch(() => {});
                        if (muteBtn) muteBtn.innerHTML = isGlobalAudioON ? unmuteSVG : muteSVG;
                    }
                });

                // Leave (Always mute)
                reel.addEventListener('mouseleave', () => {
                    isHovering = false; 
                    if (player) {
                        player.setMuted(false).catch(() => {});
                    }
                });

                // Global Mute Toggle via Button
                if (muteBtn) {
                    muteBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        
                        isGlobalAudioON = !isGlobalAudioON; 
                        
                        if (player) {
                            player.setMuted(!isGlobalAudioON).catch(() => {});
                            if (isGlobalAudioON) {
                                player.setVolume(0.5).catch(() => {});
                            }
                        }
                        
                        // Visually update the SVG icon on all reels across the track
                        document.querySelectorAll('.reel-mute-btn').forEach(btn => {
                            btn.innerHTML = isGlobalAudioON ? unmuteSVG : muteSVG;
                        });
                    });
                }
            });
        }
    })();
  
