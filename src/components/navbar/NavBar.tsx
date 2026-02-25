import { Link } from "react-router-dom";

function NavBar() {
  return (
    <>
      <header className="bg-green-700">
        <div className="container flex mx-auto justify-between items-center py-4 px-10 text-white">
          <Link className="font-bold text-2xl" to="/home">
            Projeto FarmaGen
          </Link>
          <div className="flex gap-8  text-lg">
            <Link className="hover:underline" to="/categorias">
              Lista Categorias
            </Link>
            <Link className="hover:underline" to="/cadastrarcategoria/">
              Cadastrar Categoria
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}

export default NavBar;
