
// import {useGetgalleryQuery} from '../../redux/servises/galleryApi';  
import { useGetGalleryQuery } from '../../redux/services/hotel/galleryAPI';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

const Gallery = () => {
    const { data: gallery, isError, error, isLoading } = useGetGalleryQuery();
    if (isLoading) {
        return <div>Loading...</div>
    }
    if (isError) {

        return <div>Error: {error.message}{console.log(error.status)}{console.log(gallery)}</div>


    }
    return (
        <div>

            <Carousel>
                {gallery.map((image) => (
                    <div key={image.id}>
                        <img src={`https://gotrip.api.rashin-web-dev.com/${image.image}`} alt="img" />
                        {/* <p className="legend">Image 1</p> */}
                    </div>
                ))}
                
            </Carousel>
        </div>
    )
};



export default Gallery;