document.addEventListener("DOMContentLoaded", function () {//load hone do pehle bhai...
  const homeKitchenGrid = document.getElementById("home-kitchen-grid");
  const popularItemsCarousel = document.getElementById("popular-items-carousel");

  const homeKitchenItems = [
    { name: "Home made pizza", price: "₹190", discount: "50%", rating: "4.2", time: "50-79 min", image: "https://images.unsplash.com/photo-1571407921708-4202261ea9e9?q=80&w=1099&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "Home made pizza", price: "₹190", rating: "4.0", time: "50-79 min", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBpenphJTIwcG5nfGVufDB8fDB8fHww" },
    { name: "Home made pizza", price: "₹190", discount: "20%", rating: "4.5", time: "50-79 min", image: "https://t4.ftcdn.net/jpg/06/07/04/41/360_F_607044129_mlPAREptH5szQjdJ8cku2tC718zawrxu.jpg" },
    { name: "Home made pizza", price: "₹190", rating: "4.1", time: "50-79 min", image: "https://img.freepik.com/free-photo/top-view-pepperoni-pizza-with-mushroom-sausages-bell-pepper-olive-corn-black-wooden_141793-2158.jpg?semt=ais_hybrid&w=740" },
    { name: "Home made pizza", price: "₹190", discount: "40%", rating: "4.7", time: "50-79 min", image: "https://i.pinimg.com/736x/b0/ca/32/b0ca32465f36b9b135c021e5f25dc938.jpg" },
    { name: "Home made pizza", price: "₹190", rating: "4.3", time: "50-79 min", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGl6emElMjBwbmd8ZW58MHx8MHx8fDA%3D" },
    { name: "Home made pizza", price: "₹190", discount: "20%", rating: "4.4", time: "50-79 min", image: "https://img.freepik.com/free-photo/mixed-pizza-with-various-ingridients_140725-3790.jpg?semt=ais_hybrid&w=740" },
    { name: "Home made pizza", price: "₹190", discount: "35%", rating: "4.6", time: "50-79 min", image: "https://c4.wallpaperflare.com/wallpaper/886/874/504/pizza-cheese-tomatoes-mushrooms-wallpaper-preview.jpg" },
    { name: "Home made pizza", price: "₹190", discount: "20%", rating: "4.7", time: "50-79 min", image: "https://images.unsplash.com/photo-1528830984461-4d5c3cc1abf0?q=80&w=2231&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "Home made pizza", price: "₹190", discount: "50%", rating: "4.6", time: "50-79 min", image: "https://plus.unsplash.com/premium_photo-1733259709671-9dbf22bf02cc?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "Home made pizza", price: "₹190", discount: "30%", rating: "4.6", time: "50-79 min", image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "Home made pizza", price: "₹190", discount: "40%", rating: "4.6", time: "50-79 min", image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
  ];

  const popularItems = [
    { name: "Home made pizza", price: "₹190", rating: "4.7", time: "50-79 min", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60" },
    { name: "Tandoori Chicken", price: "₹184", discount: "20%", rating: "4.5", time: "15-20 min", image: "https://t4.ftcdn.net/jpg/06/12/03/85/360_F_612038524_JSdZDp3QCWCntBgWTFuli5XtV0JIxZza.jpg" },
    { name: "Chilli Chicken", price: "₹116", discount: "50%", rating: "4.1", time: "30-40 min", image: "https://png.pngtree.com/thumb_back/fw800/background/20240109/pngtree-chilli-chicken-realistic-images-image_15609003.jpg" },
    { name: "Hawaiian Pizza", price: "₹199", discount: "5%", rating: "4.2", time: "25 min", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60" },
    { name: "Tandoori Korma", price: "₹190", discount: "10%", rating: "4.3", time: "20 min", image: "https://t4.ftcdn.net/jpg/06/12/03/85/360_F_612038524_JSdZDp3QCWCntBgWTFuli5XtV0JIxZza.jpg" }
  ];

  function createFoodCard(item) {//making card
    const card = document.createElement("div");
    card.className = "food-card";

    card.innerHTML = `
      <div class="food-image">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        ${item.discount ? `<div class="discount-tag">${item.discount}</div>` : ""}
      </div>
      <div class="food-details">
        <div class="food-title-price">
          <span class="food-name">${item.name}</span>
          <span class="food-price">${item.price}</span>
        </div>
        <div class="food-meta">
          <div class="rating">
            <svg width="16" height="16" viewBox="0, 0, 24, 24" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            <span>${item.rating}</span>
          </div>
          <div class="time">${item.time}</div>
          <div class="quantity-control">
            <button class="add-btn" aria-label="Add ${item.name} to cart">
              <svg viewBox="0 0 24 24" fill="none"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </button>
            <div class="quantity-counter" style="display: none;">
              <button class="quantity-btn minus" aria-label="Decrease quantity of ${item.name}">-</button>
              <span class="quantity-count">1</span>
              <button class="quantity-btn plus" aria-label="Increase quantity of ${item.name}">+</button>
            </div>
          </div>
        </div>
      </div>
    `;


    const addBtn = card.querySelector('.add-btn');
    const quantityCounter = card.querySelector('.quantity-counter');
    const minusBtn = card.querySelector('.minus');
    const plusBtn = card.querySelector('.plus');
    const quantityCount = card.querySelector('.quantity-count');

    addBtn.addEventListener('click', () => {
      addBtn.style.display = 'none';//main button ko gayab krdenge
      quantityCounter.style.display = 'flex';
    });

    plusBtn.addEventListener('click', () => {
      let currentCount = parseInt(quantityCount.textContent);
      quantityCount.textContent = currentCount + 1;
    });//plus

    minusBtn.addEventListener('click', () => {
      let currentCount = parseInt(quantityCount.textContent);
      if (currentCount > 1) {
        quantityCount.textContent = currentCount - 1;
      } else { // if currcount===1 toh hide krdenge and reset krdenge
        quantityCounter.style.display = 'none';
        addBtn.style.display = 'flex';
        quantityCount.textContent = 1; //reset
      }
    });// minus

    return card;
  }

  homeKitchenItems.forEach(item => homeKitchenGrid.appendChild(createFoodCard(item)));
  popularItems.forEach(item => popularItemsCarousel.appendChild(createFoodCard(item)));

  const carousel = document.querySelector(".carousel-items");
  const prevBtn = document.querySelector(".carousel-arrow.prev");
  const nextBtn = document.querySelector(".carousel-arrow.next");
  let autoSlideInterval; //interval storing 

  if (carousel && prevBtn && nextBtn && carousel.querySelector(".food-card")) {
    const scrollAmount = carousel.querySelector(".food-card").offsetWidth + 30; //card size+30px

    const updateButtons = () => {
      prevBtn.disabled = carousel.scrollLeft < 10; //at the start, disable prev btn
      nextBtn.disabled = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 10;
      // at the end, disable next btn
    };

    const slide = (direction) => { // -1-->left, +1--> right
      carousel.scrollBy({ left: direction * scrollAmount, behavior: "smooth" });
    };

    const startAutoSlide = () => {
      stopAutoSlide();
      autoSlideInterval = setInterval(() => { //if at the end, scrolling back to the left
        if (carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 10) {
          carousel.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          slide(1); //-->right-->
        }
      }, 3000);
    };

    const stopAutoSlide = () => {
      clearInterval(autoSlideInterval);
    };

    nextBtn.addEventListener("click", () => {
      slide(1);
      stopAutoSlide();
      startAutoSlide();
    });
    prevBtn.addEventListener("click", () => {
      slide(-1);
      stopAutoSlide();
      startAutoSlide();
    });
    // Update the buttons whenever the user scrolls the carousel manually.
    carousel.addEventListener("scroll", () => updateButtons(), { passive: true });

    //initial setup
    updateButtons();
    startAutoSlide();
  }

  const requestDishBtn = document.querySelector(".request-dish-btn");
  const requestDishModal = document.getElementById("requestDishModal");
  const cancelBtn = requestDishModal.querySelector(".cancel-btn");
  const dishRequestForm = document.getElementById("dishRequestForm");

  const openModal = () => {//opening the modal
    requestDishModal.style.display = "flex";
    document.body.classList.add("body-no-scroll"); //preventing scrolling while modal opened
  };

  const closeModal = () => {
    requestDishModal.style.display = "none";
    document.body.classList.remove("body-no-scroll"); //start scroll again
  };

  requestDishBtn.addEventListener("click", openModal);
  cancelBtn.addEventListener("click", closeModal);
  requestDishModal.addEventListener("click", (e) => {
    if (e.target === requestDishModal) closeModal();
  });

  dishRequestForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Your dish request has been submitted successfully!");
    dishRequestForm.reset();
    closeModal();
  });

  const tag = document.createElement('script');
  tag.src = "https://www.youtube.com/iframe_api";
  const firstScriptTag = document.getElementsByTagName('script')[0];
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

  let player;
  window.onYouTubeIframeAPIReady = function () {
    // Creates a new YouTube player inside the '<div id="youtube-player"></div>'.
    player = new YT.Player('youtube-player', {
      height: '100%',
      width: '100%',
      videoId: 'kRCH8kD1GD0',
      playerVars: { // Player configuration options
        'playsinline': 1,
        'autoplay': 0,
        'controls': 0,
        'rel': 0,
        'showinfo': 0,
        'loop': 1,
        'playlist': 'kRCH8kD1GD0'
      },
      events: {
        'onStateChange': onPlayerStateChange
      }
    });
  }

  const videoWrapper = document.querySelector('.video-player-wrapper');

  function onPlayerStateChange(event) {
    // If the video is playing...
    if (event.data == YT.PlayerState.PLAYING) {
      videoWrapper.classList.add('playing');
    } else {
      videoWrapper.classList.remove('playing');
    }
  }

  if (videoWrapper) {
    videoWrapper.addEventListener('click', () => {
      if (player && typeof player.getPlayerState === 'function') {
        const playerState = player.getPlayerState();
        if (playerState === YT.PlayerState.PLAYING) {
          player.pauseVideo();
        } else {
          player.playVideo();
        }
      }
    });
  }
});