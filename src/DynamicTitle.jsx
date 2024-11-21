import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DynamicTitle = () => {
    const location = useLocation();

    useEffect(() => {
       
        const titles = {
            '/': 'Home - My App',
            '/login': 'About Us - My App',
            '/register': 'Contact Us - My App',
        };

       
        document.title = titles[location.pathname] || 'My App';
    }, [location]);

    return null; 
};

export default DynamicTitle;
