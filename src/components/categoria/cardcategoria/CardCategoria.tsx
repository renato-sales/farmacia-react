import { Link } from "react-router-dom";
import type Categoria from "../../../models/Categoria";

interface CardCategoriaProps {
  categoria: Categoria;
}

function CardCategoria({ categoria }: CardCategoriaProps) {
  return (
    <div className="border-2 flex flex-col rounded-2xl overflow-hidden justify-evenly text-center p-4">
      <header className="py-2 px-6  text-emerald-700 font-bold text-4xl">
        Categoria
      </header>

      <p className="p-4 text-2xl h-full">{categoria.descricao}</p>

      <div className="flex justify-center gap-8">
        <Link
          to={`/editarcategoria/${categoria.id}`}
          className="w-1/3  bg-indigo-400 hover:bg-indigo-800 
            flex items-center justify-center py-2 rounded-sm"
        >
          <button>Editar</button>
        </Link>

        <Link
          to={`/deletarcategoria/${categoria.id}`}
          className="bg-red-400 hover:bg-red-700 
            flex items-center justify-center w-1/3 rounded-sm"
        >
          <button>Deletar</button>
        </Link>
      </div>
    </div>
  );
}

export default CardCategoria;
