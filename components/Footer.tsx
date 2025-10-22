
import React from 'react';
import { Icon } from './Icon';

const FooterLinkColumn: React.FC<{ title: string; links: string[] }> = ({ title, links }) => (
  <div>
    <h3 className="text-white text-sm font-bold uppercase tracking-wider">{title}</h3>
    <ul className="mt-4 space-y-3">
      {links.map(link => (
        <li key={link}>
          <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">{link}</a>
        </li>
      ))}
    </ul>
  </div>
);

const SocialIcon: React.FC<{ name: 'twitter' | 'facebook' | 'youtube' | 'instagram' }> = ({ name }) => (
  <a href="#" className="p-2 bg-gray-600 hover:bg-gray-500 rounded-full text-white transition-colors">
    <Icon name={name} className="w-5 h-5"/>
  </a>
);

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8 px-4 md:px-12 mt-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
             <FooterLinkColumn title="Buscar una tienda" links={["Hacerse miembro", "Enviar comentarios"]} />
          </div>
          <FooterLinkColumn title="Ayuda" links={["Obtener ayuda", "Estado del pedido", "Envíos y entregas", "Devoluciones", "Opciones de pago", "Contacto"]} />
          <FooterLinkColumn title="Acerca de ShoesDrip" links={["Novedades", "Trabaja con nosotros", "Inversores", "Sostenibilidad"]} />
          <div className="col-span-2 md:col-span-4 lg:col-span-1 flex justify-start lg:justify-end space-x-3 items-start">
            <SocialIcon name="twitter" />
            <SocialIcon name="facebook" />
            <SocialIcon name="youtube" />
            <SocialIcon name="instagram" />
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} shoesdrip_.940, Inc. Todos los derechos reservados.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Guías</a>
            <a href="#" className="hover:text-white">Términos de uso</a>
            <a href="#" className="hover:text-white">Términos de venta</a>
            <a href="#" className="hover:text-white">Política de privacidad y cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
