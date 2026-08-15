// Interacciones de la ficha de producto: miniaturas, modal de zoom y pestañas Producto/Imágenes.
// Aislado del navbar/menú (nav.js) para no afectar otras páginas del sitio.

function toExchangeImage(thumbnail) {
  const mainImage = document.getElementById('img_main');
  if (mainImage) {
    mainImage.src = thumbnail.src;
  }
}

function viewImage(src) {
  const modal = document.getElementById('image-modal');
  const modalImage = document.getElementById('modal-image');
  if (modal && modalImage) {
    modalImage.src = src;
    modal.classList.remove('hidden');
  }
}

function closeModal() {
  const modal = document.getElementById('image-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeModal();
});

document.addEventListener('DOMContentLoaded', function () {
  const productTab = document.getElementById('product-tab');
  const imagesTab = document.getElementById('images-tab');
  const infoSection = document.getElementById('information-section');
  const imagesSection = document.getElementById('images-section');

  if (!productTab || !imagesTab || !infoSection || !imagesSection) return;

  function setActive(activeTab, inactiveTab, sectionToShow, sectionToHide) {
    activeTab.classList.add('bg-blue-600', 'text-white');
    activeTab.classList.remove('bg-gray-100', 'text-gray-700');
    inactiveTab.classList.remove('bg-blue-600', 'text-white');
    inactiveTab.classList.add('bg-gray-100', 'text-gray-700');
    sectionToShow.classList.remove('hidden');
    sectionToHide.classList.add('hidden');
  }

  productTab.addEventListener('click', () => setActive(productTab, imagesTab, infoSection, imagesSection));
  imagesTab.addEventListener('click', () => setActive(imagesTab, productTab, imagesSection, infoSection));
});
