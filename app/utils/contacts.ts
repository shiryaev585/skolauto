export interface ContactInfo {
    value: string;
    type?: string;
    href?: string;
};

export interface Contacts {
    phone: ContactInfo;
    email?: ContactInfo;
    address: ContactInfo;
    coords: [number, number];
};

const coords: Contacts['coords'] = [36.050365, 52.951598];
const point = encodeURIComponent(coords.join(','));

export const contacts: Contacts = {
    phone: {
        value: '+7(910)303-14-55',
        type: 'tel:',
    },
    // email: {
    //     value: 'test-mail@mail.ru',
    //     type: 'mailto:',
    // },
    address: {
        value: 'г. Орёл, р-н Заводской, ул. Колхозная, 11',
        href: `https://yandex.ru/maps/10/orel/?ll=${point}&mode=whatshere&whatshere%5Bpoint%5D=${point}&whatshere%5Bzoom%5D=20.59&z=17`,
    },
    coords,
};
