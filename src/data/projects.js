/* =====================================================================
   APNE PROJECTS YAHAN ADD KARO
   ---------------------------------------------------------------------
   1. Image ko  src/assets/project_imgs/  me rakho
   2. Neeche upar wali import list me ek line add karo:
        import meriImage from '../assets/project_imgs/meri-image.jpg'
   3. Us category ki list me ek naya { ... } block copy-paste karo:
        title       -> project ka naam
        description -> 1-2 lines
        tags        -> technologies / tools
        image       -> meriImage   (quotes ke bina, import wala naam)
        link        -> live project ka URL ('' chhor do to card clickable nahi hoga)
   Categories ke ids: custom | wordpress | 3d
   ===================================================================== */

import carImg from '../assets/project_imgs/car.jpg'
import feshionImg from '../assets/project_imgs/feshiOne_under_30kb.webp'
import shoesImg from '../assets/project_imgs/shoes_web_under_30kb.jpg'
import selvaImg from '../assets/project_imgs/selva_under_30kb.webp'
import wp1Img from '../assets/project_imgs/wordpress1.png'
import wp2Img from '../assets/project_imgs/wordpress2.png'
import wp3Img from '../assets/project_imgs/fusionRes.jpg'

export const CATEGORIES = [
  {
    id: 'custom',
    number: '01',
    title: 'Custom Web Development',
    tags: 'Frontend · Backend · Full-Stack',
    description: 'Fast, scalable websites and web apps built from scratch.',
  },
  {
    id: 'wordpress',
    number: '02',
    title: 'WordPress Development',
    tags: 'Themes · Plugins · WooCommerce',
    description: 'Custom WordPress sites and stores that are easy to manage.',
  },
  {
    id: '3d',
    number: '03',
    title: '3D Models in Blender',
    tags: 'Products · Characters · Animation',
    description: 'Realistic 3D models, renders and animations for brands.',
  },
]

export const PROJECTS = {
  custom: [
    {
      title: 'Mustang Car Website',
      description: 'Car dealership website built with React, HTML and Tailwind CSS for a seamless user experience.',
      tags: ['React', 'HTML', 'Tailwind CSS'],
      image: carImg,
      link: 'https://car-brand-project-five.vercel.app/',
    },
    {
      title: 'Residential E-commerce Store',
      description: 'Residential e-commerce store built with React, HTML and Tailwind CSS, featuring a modern design and smooth user experience.',
      tags: ['React', 'HTML', 'Tailwind CSS'],
      image: wp3Img,
      link: 'https://fusionbuildsprojects.vercel.app/',
    },
    {
      title: 'Shoe Store Website',
      description: 'Shoe store website built with React, HTML and Tailwind CSS, featuring a modern design and smooth user experience.',
      tags: ['React', 'HTML', 'Tailwind CSS'],
      image: shoesImg,
      link: 'https://shoewebproject.vercel.app/',
    },
    {
      title: 'Restaurant Website',
      description: 'Restaurant website built with React, HTML and Tailwind CSS, featuring a modern design and smooth user experience.',
      tags: ['React', 'HTML', 'Tailwind CSS'],
      image: selvaImg,
      link: 'https://my-resturent-mu.vercel.app/',
    },
    {
      title: 'Feshin E-commerce Store',
      description: 'E-commerce store built with React, HTML and Tailwind CSS, featuring a modern design and smooth user experience.',
      tags: ['React', 'HTML', 'Tailwind CSS'],
      image: feshionImg,
      link: 'https://feshionia.vercel.app/',
    },
  ],
  wordpress: [
    {
      title: 'Coffee Shop Website',
      description: 'Coffee shop website built with WordPress and Elementor, featuring a modern design and smooth user experience.',
      tags: ['WordPress', 'Elementor'],
      image: wp2Img,
      link: 'https://effervescent-cranachan-43ce32.netlify.app/',
    },
    {
      title: 'GYM Website',
      description: 'GYM website built with WordPress and Elementor, featuring a modern design and smooth user experience.',
      tags: ['WordPress', 'Elementor'],
      image: wp1Img,
      link: 'https://bright-malasada-8e4ffb.netlify.app/',
    },
  ],
  '3d': [
    {
      title: '3D Product Render',
      description: 'Short description of what you modeled and where it is used.',
      tags: ['Blender', 'Cycles'],
      image: '',
      link: '',
    },
    {
      title: '3D Character',
      description: 'Short description of what you modeled and where it is used.',
      tags: ['Blender', 'Animation'],
      image: '',
      link: '',
    },
  ],
}