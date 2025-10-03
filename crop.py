from PIL import Image
import numpy as np

def crop_transparent_background(input_path, output_path):
    """
    Crop an image to remove transparent background.
    
    Args:
        input_path: Path to input image (e.g., 'front_view.png')
        output_path: Path to save cropped image (e.g., 'front_view_cropped.png')
    """
    # Open the image
    img = Image.open(input_path)
    
    # Convert to RGBA if not already
    if img.mode != 'RGBA':
        img = img.convert('RGBA')
    
    # Get the alpha channel
    alpha = np.array(img)[:, :, 3]
    
    # Find where the alpha channel is not transparent (> 0)
    rows = np.any(alpha > 0, axis=1)
    cols = np.any(alpha > 0, axis=0)
    
    # Find the bounding box
    row_min, row_max = np.where(rows)[0][[0, -1]]
    col_min, col_max = np.where(cols)[0][[0, -1]]
    
    # Crop the image
    cropped = img.crop((col_min, row_min, col_max + 1, row_max + 1))
    
    # Save the cropped image
    cropped.save(output_path)
    
    print(f"Image cropped successfully!")
    print(f"Original size: {img.size}")
    print(f"Cropped size: {cropped.size}")
    print(f"Saved to: {output_path}")

# Usage
if __name__ == "__main__":
    # Crop the image
    crop_transparent_background('front_view.png', 'front_view_cropped.png')
    
    # If you want to crop multiple images:
    # crop_transparent_background('hero_product_image.png', 'hero_product_image_cropped.png')
    # crop_transparent_background('model_w_camera.png', 'model_w_camera_cropped.png')