// Assurez-vous d'importer tous les composants et hooks nécessaires (NavLink, HiUserAdd, HiUser, HiX, HiMenu, HiSearch, FloatingInput, Button, BiMailSend)

import { BiMailSend } from "react-icons/bi";
import { FloatingInput } from "../common/InputFloting";
import { HiSearch } from "react-icons/hi";
import Button from "../common/Button";

const FilterSearch = () => {
    return (
    <div className="flex justify-center">
          <div className="">
            <FloatingInput
              id="destination"
              label="destination"
              type="text"
              value={""}
              onChange={(e: any) => e.target.value}
              icon={<BiMailSend />}
              error=""
              required
              classInput="rounded-t-none rounded-l-lg"
            />
          </div>
          <div className="">
            <FloatingInput
              id="date"
              label="date"
              type="date"
              value={""}
              onChange={(e: any) => e.target.value}
              error=""
              required
              classInput="rounded-t-none"
            />
          </div>
          <div className="">
            <FloatingInput
              id="nombre de personne"
              label="people_nomber"
              type="number"
              value={""}
              onChange={(e: any) => e.target.value}
              error=""
              required
              classInput="rounded-t-none"
            />
          </div>
          <div className="">
            <Button
              label=""
              icon={<HiSearch />}
              classButton="px-5 py-[18px] rounded-none rounded-r-lg"
            />
          </div>
        </div>
    )
};

export default FilterSearch
