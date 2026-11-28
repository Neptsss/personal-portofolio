import type { Certificates } from "../types/Certificates";
import frontJS from '../assets/image/certificate/front_JS.webp';
import frontReact from '../assets/image/certificate/front_react.webp';
import appRn from '../assets/image/certificate/app_rn.webp';
import appFltr from '../assets/image/certificate/app_fltr.webp';

export const certificates: Certificates[] = [
    {
        title: 'Frontend JavaScript',
        slug: 'frontend-javascript',
        organization: 'MySkill',
        image: frontJS,
    },
    {
        title: 'Frontend React.js',
        slug: 'frontend-reactjs',
        organization: 'MySkill',
        image: frontReact,
    },
    {
        title: 'App Development With React Native',
        slug: 'app-development-with-react-native',
        organization: 'MySkill',
        image: appRn,
    },
    {
        title: 'App Development With Flutter',
        slug: 'app-development-with-flutter',
        organization: 'MySkill',
        image: appFltr,
    },
]
