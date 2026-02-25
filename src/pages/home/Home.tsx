import ImgHome from "../../assets/img/img-home.png";
import ListaCategorias from "../../components/categoria/listacategorias/ListaCategorias";

function Home() {
  return (
    <>
      <div className="bg-green-700">
        <div className="container grid grid-cols-2 text-white mx-auto">
          <div className="flex flex-col gap-4 items-center justify-center py-4">
            <h2 className="text-5xl font-bold">FarmaGen</h2>
            <p className="text-xl">
              Se até seu deploy precisa de saúde, imagina você.
            </p>
          </div>

          <div className="flex justify-center ">
            <img src={ImgHome} alt="Imagem Página Home" className="w-2/3" />
          </div>
        </div>
      </div>
      <ListaCategorias />
    </>
  );
}

export default Home;
