

import Banner from "./components/Banner";
import Card from "./components/Card";
import FormaDeBolo from "./components/FormaDeBolo";
import Header from "./components/Header";
import { Componente1, Componente2, Componente3 } from "./components/VariosComponentes";
import CardDi from "./components/CardDi";


const App = () => {
  return ( 
    // parte visivel do componente
    <>
     {/* <Header />
     <Banner />
     <Componente1 />
     <Componente2 />
     <Componente3 /> */}
     {/* <FormaDeBolo sabor ="laranja" cobertura ="chocolate" />
     <FormaDeBolo sabor ="leite" cobertura ="ninho" /> */}
     <Card 
     imagem={"https://th.bing.com/th/id/OIP.ZoTQrSsleEfI4JAqmxmhUwHaDz?w=326&h=179&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"}
     titulo={"noticia 1"} 
     categoria={"esportes"} 
     paragrafo={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni pariatur necessitatibus nobis dolorem perspiciatis deleniti. Commodi nemo possimus, hic ab unde adipisci facilis nostrum, dolore quam quasi magni laboriosam ea."}
     tipo={"A"} />
     

     <Card 
    //  imagem={"https://th.bing.com/th/id/OIP.iybZGxU_OSiJnlDUqSD5NgHaE8?w=227&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"}
     titulo={"noticia 2"} 
     categoria={"finanças"} 
     paragrafo={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni pariatur necessitatibus nobis dolorem perspiciatis deleniti. Commodi nemo possimus, hic ab unde adipisci facilis nostrum, dolore quam quasi magni laboriosam ea."} />

     <Card 
    //  imagem={"https://th.bing.com/th/id/OIP.SNr775WBNHy14dIsTGJz_wHaEK?w=277&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"}
     titulo={"noticia 3"} 
     categoria={"culinária"} 
     paragrafo={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni pariatur necessitatibus nobis dolorem perspiciatis deleniti. Commodi nemo possimus, hic ab unde adipisci facilis nostrum, dolore quam quasi magni laboriosam ea."} />

     <CardDi>
      <h1>not4</h1>
      <img src="https://th.bing.com/th/id/OIP.SNr775WBNHy14dIsTGJz_wHaEK?w=277&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt=""  />
     </CardDi>
     <CardDi>
      
      <img src="https://th.bing.com/th/id/OIP.SNr775WBNHy14dIsTGJz_wHaEK?w=277&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt=""  />
      <h1>not4</h1>
     </CardDi>
    </>

   
   );
}
 
export default App;

