//Tämä index.js on pakollinen tässä expo routerissa, jotta se toimii. Ohjataan suoraan Homeen.
import { Redirect } from 'expo-router';


export default function Index() {
    return <Redirect href={"/home"} />;
}
