"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SearchBar from "./SearchBar";
import NavLinkList from "./NavLinkList";
import { EASE_OUT } from "@/lib/motion";

const DesktopNav = () => {
  const [searching, setSearching] = useState(false);

  return (
    <nav
      aria-label="Main"
      className="relative hidden lg:flex h-11 flex-1 items-center justify-center"
    >
		<AnimatePresence mode="wait" initial={false}>
			{searching? (<></>)
			:(<>
				<motion.div>
					
				</motion.div>
			</>)}
		</AnimatePresence>
	</nav>
  );
};

export default DesktopNav;
