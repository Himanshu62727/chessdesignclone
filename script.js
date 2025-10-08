
  const pieces = document.querySelectorAll('#chess-giti');
  let selectedPiece = null;

  pieces.forEach(piece => {
    piece.addEventListener('mousedown', (e) => {
      selectedPiece = piece;
      piece.style.position = 'absolute';
      piece.style.zIndex = 1000;
    });
  });

  document.addEventListener('mousemove', (e) => {
    if (selectedPiece) {
      selectedPiece.style.left = e.pageX - 40 + 'px';
      selectedPiece.style.top = e.pageY - 40 + 'px';
    }
  });

  document.addEventListener('mouseup', () => {
    selectedPiece = null;
  });

  // Select any image (for example, the king)
  const piece = document.querySelector('#chess-giti'); 

  // Make sure the piece can move freely
  piece.style.position = 'absolute';
  piece.style.pointerEvents = 'none'; // so it doesn't block mouse

  // Move the image with the mouse
  document.addEventListener('mousemove', (e) => {
    piece.style.left = e.pageX + 'px';
    piece.style.top = e.pageY + 'px';
  });
