/* ---- LEVEL 2: OPEN AND CLOSE THE MODAL ---- */

// TODO 7: Select the modal, the open button, and the close button.
//         Then make the open button call showModal().
//         Follow Step 2.4 in the guide.
function openModal() {
    document.getElementById('video-modal').showModal();
}



// TODO 8: Make the close button call close().
//         Follow Step 2.5 in the guide.
function closeModal() {
    document.getElementById('video-modal').close();
}



/* ---- LEVEL 3: STOP THE VIDEO WHEN THE MODAL CLOSES ---- */

// TODO 9: When the modal closes, reset the iframe's src.
//         Follow Step 3.3 in the guide.

function stopVideo() {
    const video = document.getElementById('video');
    video.src = video.src;
}


/* ---- LEVEL 4 (STRETCH): JAVASCRIPT ACCORDION ---- */

// TODO 12: Make clicking a question open its answer and
//          close all the others.
//          Follow Step 4.3 in the guide.

function toggleFaq(button) {
    const item = button.parentElement;
    const wasOpen = item.classList.contains('open');
    const faqItems = document.getElementsByClassName('faq-item');
    for (let i = 0; i < faqItems.length; i++) {
        faqItems[i].classList.remove('open');
    }
    if (!wasOpen) {
        item.classList.add('open');
    }
}

