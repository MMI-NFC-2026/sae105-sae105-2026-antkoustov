#lightbox[open] { 
    animation: ________________ 600ms;
    animation: zoom-in 600ms forwards;
}
@keyframes ___________ { 
@keyframes zoom-in { 
    from {
        opacity: 0; 
        transform: scale(0.1);
    }
}

dialog#lightbox::backdrop {
    animation:_________3s;
    background-color: rgba(196, 166, 138, 0.85);
    animation: backdropFade 3s ease forwards;
}
@keyframes ________ {
@keyframes backdropFade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

#lightbox img {
  display: block;
  width: 45vw;
  max-width: 100%;
  max-height: 75vh;
  height: auto;
}