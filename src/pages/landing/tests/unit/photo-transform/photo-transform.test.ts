import { constrainPhotoView, initialPhotoView, zoomPhotoView } from '../../../lib/photo-transform';

const bounds = { viewportWidth: 400, viewportHeight: 300, imageWidth: 400, imageHeight: 200 };
const center = { x: 0, y: 0 };

describe('photo transform', () => {
  test('keeps the cursor anchor fixed when zooming', () => {
    const anchor = { x: 100, y: 30 };
    expect(zoomPhotoView(initialPhotoView, 2, anchor, anchor, bounds)).toEqual({
      scale: 2,
      x: -100,
      y: -30,
    });
  });

  test('clamps the scale and resets offsets when fitting the image', () => {
    const zoomed = zoomPhotoView(initialPhotoView, 10, center, center, bounds);
    expect(zoomed.scale).toBe(4);
    expect(zoomPhotoView({ ...zoomed, x: 200, y: 100 }, 0.01, center, center, bounds)).toEqual(
      initialPhotoView,
    );
  });

  test('prevents panning beyond the image edges', () => {
    expect(constrainPhotoView({ scale: 2, x: 1000, y: -1000 }, bounds)).toEqual({
      scale: 2,
      x: 200,
      y: -50,
    });
  });

  test('supports moving the pinch midpoint during zoom', () => {
    expect(zoomPhotoView(initialPhotoView, 2, center, { x: 40, y: 20 }, bounds)).toEqual({
      scale: 2,
      x: 40,
      y: 20,
    });
  });
});
