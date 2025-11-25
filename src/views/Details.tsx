import Button from "../components/ui/atoms/Button";
import arrowIcon from "../assets/icons/arrowIcon.svg";
import { Link } from "react-router";
export default function Details() {
  return (
    <div className="container mx-auto py-4 px-3 min-h-[100vh] flex flex-col gap-3">
      <Link to="/">
        <Button className="flex items-center gap-2 self-start">
          <img src={arrowIcon} alt="arrowIcon" className="w-4" />
          Back to list
        </Button>
      </Link>
      <div className="flex flex-col gap-4">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded text-white text-center">
          <h1 className="text-xl">⚡Name</h1>
          <p>#004</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div>
            <div className="bg-gray-100 rounded-full w-64 h-64 mx-auto flex items-center justify-center">
              <img
                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/31.png"
                alt=""
                className="w-full h-full"
              />
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-2 items-start">
              <div className="bg-gray-50 p-4 rounded text-center">
                <p className="text-sm text-gray-500">Height</p>
                <p className="font-bold text-xl">0.6m</p>
              </div>
              <div className="bg-gray-50 p-4 rounded text-center">
                <p className="text-sm text-gray-500">Weight</p>
                <p className="font-bold text-xl">6.9kg</p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-xl">Types</h3>
              <div className="flex gap-2">
                <p className="bg-gray-50 p-1 px-3 rounded border border-gray-200">
                  Fire
                </p>
                <p className="bg-gray-50 p-1 px-3 rounded border border-gray-200">
                  Water
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
