import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import ReactDOM from "react-dom";

/* ─── EMBEDDED DATA (193 countries) ─────────────────────────────── */
const COUNTRIES_DATA = [
{"cca3":"AFG","cca2":"AF","flag":"🇦🇫","name":{"common":"Afghanistan"},"flags":{"png":"https://flagcdn.com/w320/af.png"},"population":38928341,"region":"Asia","capital":["Kabul"],"subregion":"Southern Asia","languages":"Pashto, Dari","currencies":"Afghan afghani (؋)","borders":["IRN","PAK","TKM","UZB","TJK","CHN"]},
{"cca3":"ALB","cca2":"AL","flag":"🇦🇱","name":{"common":"Albania"},"flags":{"png":"https://flagcdn.com/w320/al.png"},"population":2837743,"region":"Europe","capital":["Tirana"],"subregion":"Southern Europe","languages":"Albanian","currencies":"Albanian lek (L)","borders":["GRC","MKD","MNE","SRB","XKX"]},
{"cca3":"DZA","cca2":"DZ","flag":"🇩🇿","name":{"common":"Algeria"},"flags":{"png":"https://flagcdn.com/w320/dz.png"},"population":44700000,"region":"Africa","capital":["Algiers"],"subregion":"Northern Africa","languages":"Arabic","currencies":"Algerian dinar (د.ج)","borders":["TUN","LBY","NER","ESH","MRT","MLI","MAR"]},
{"cca3":"AND","cca2":"AD","flag":"🇦🇩","name":{"common":"Andorra"},"flags":{"png":"https://flagcdn.com/w320/ad.png"},"population":77265,"region":"Europe","capital":["Andorra la Vella"],"subregion":"Southern Europe","languages":"Catalan","currencies":"Euro (€)","borders":["FRA","ESP"]},
{"cca3":"AGO","cca2":"AO","flag":"🇦🇴","name":{"common":"Angola"},"flags":{"png":"https://flagcdn.com/w320/ao.png"},"population":32866268,"region":"Africa","capital":["Luanda"],"subregion":"Middle Africa","languages":"Portuguese","currencies":"Angolan kwanza (Kz)","borders":["COG","COD","ZMB","NAM"]},
{"cca3":"ATG","cca2":"AG","flag":"🇦🇬","name":{"common":"Antigua and Barbuda"},"flags":{"png":"https://flagcdn.com/w320/ag.png"},"population":97929,"region":"Americas","capital":["Saint John's"],"subregion":"Caribbean","languages":"English","currencies":"Eastern Caribbean dollar ($)","borders":[]},
{"cca3":"ARG","cca2":"AR","flag":"🇦🇷","name":{"common":"Argentina"},"flags":{"png":"https://flagcdn.com/w320/ar.png"},"population":45376763,"region":"Americas","capital":["Buenos Aires"],"subregion":"South America","languages":"Spanish","currencies":"Argentine peso ($)","borders":["BOL","BRA","CHL","PRY","URY"]},
{"cca3":"ARM","cca2":"AM","flag":"🇦🇲","name":{"common":"Armenia"},"flags":{"png":"https://flagcdn.com/w320/am.png"},"population":2963234,"region":"Asia","capital":["Yerevan"],"subregion":"Western Asia","languages":"Armenian","currencies":"Armenian dram (֏)","borders":["AZE","GEO","IRN","TUR"]},
{"cca3":"AUS","cca2":"AU","flag":"🇦🇺","name":{"common":"Australia"},"flags":{"png":"https://flagcdn.com/w320/au.png"},"population":25687041,"region":"Oceania","capital":["Canberra"],"subregion":"Australia and New Zealand","languages":"English","currencies":"Australian dollar ($)","borders":[]},
{"cca3":"AUT","cca2":"AT","flag":"🇦🇹","name":{"common":"Austria"},"flags":{"png":"https://flagcdn.com/w320/at.png"},"population":9006400,"region":"Europe","capital":["Vienna"],"subregion":"Central Europe","languages":"German","currencies":"Euro (€)","borders":["CZE","DEU","HUN","ITA","LIE","SVK","SVN","CHE"]},
{"cca3":"AZE","cca2":"AZ","flag":"🇦🇿","name":{"common":"Azerbaijan"},"flags":{"png":"https://flagcdn.com/w320/az.png"},"population":10139175,"region":"Asia","capital":["Baku"],"subregion":"Western Asia","languages":"Azerbaijani","currencies":"Azerbaijani manat (₼)","borders":["ARM","GEO","IRN","RUS","TUR"]},
{"cca3":"BHS","cca2":"BS","flag":"🇧🇸","name":{"common":"Bahamas"},"flags":{"png":"https://flagcdn.com/w320/bs.png"},"population":393248,"region":"Americas","capital":["Nassau"],"subregion":"Caribbean","languages":"English","currencies":"Bahamian dollar ($)","borders":[]},
{"cca3":"BHR","cca2":"BH","flag":"🇧🇭","name":{"common":"Bahrain"},"flags":{"png":"https://flagcdn.com/w320/bh.png"},"population":1701583,"region":"Asia","capital":["Manama"],"subregion":"Western Asia","languages":"Arabic","currencies":"Bahraini dinar (.د.ب)","borders":[]},
{"cca3":"BGD","cca2":"BD","flag":"🇧🇩","name":{"common":"Bangladesh"},"flags":{"png":"https://flagcdn.com/w320/bd.png"},"population":164689383,"region":"Asia","capital":["Dhaka"],"subregion":"Southern Asia","languages":"Bengali","currencies":"Bangladeshi taka (৳)","borders":["MMR","IND"]},
{"cca3":"BRB","cca2":"BB","flag":"🇧🇧","name":{"common":"Barbados"},"flags":{"png":"https://flagcdn.com/w320/bb.png"},"population":287371,"region":"Americas","capital":["Bridgetown"],"subregion":"Caribbean","languages":"English","currencies":"Barbadian dollar ($)","borders":[]},
{"cca3":"BLR","cca2":"BY","flag":"🇧🇾","name":{"common":"Belarus"},"flags":{"png":"https://flagcdn.com/w320/by.png"},"population":9449321,"region":"Europe","capital":["Minsk"],"subregion":"Eastern Europe","languages":"Belarusian, Russian","currencies":"Belarusian ruble (Br)","borders":["LVA","LTU","POL","RUS","UKR"]},
{"cca3":"BEL","cca2":"BE","flag":"🇧🇪","name":{"common":"Belgium"},"flags":{"png":"https://flagcdn.com/w320/be.png"},"population":11555997,"region":"Europe","capital":["Brussels"],"subregion":"Western Europe","languages":"Dutch, French, German","currencies":"Euro (€)","borders":["FRA","DEU","LUX","NLD"]},
{"cca3":"BLZ","cca2":"BZ","flag":"🇧🇿","name":{"common":"Belize"},"flags":{"png":"https://flagcdn.com/w320/bz.png"},"population":397621,"region":"Americas","capital":["Belmopan"],"subregion":"Central America","languages":"English","currencies":"Belize dollar ($)","borders":["GTM","MEX"]},
{"cca3":"BEN","cca2":"BJ","flag":"🇧🇯","name":{"common":"Benin"},"flags":{"png":"https://flagcdn.com/w320/bj.png"},"population":12123198,"region":"Africa","capital":["Porto-Novo"],"subregion":"Western Africa","languages":"French","currencies":"West African CFA franc (Fr)","borders":["BFA","NER","NGA","TGO"]},
{"cca3":"BTN","cca2":"BT","flag":"🇧🇹","name":{"common":"Bhutan"},"flags":{"png":"https://flagcdn.com/w320/bt.png"},"population":771612,"region":"Asia","capital":["Thimphu"],"subregion":"Southern Asia","languages":"Dzongkha","currencies":"Bhutanese ngultrum (Nu)","borders":["CHN","IND"]},
{"cca3":"BOL","cca2":"BO","flag":"🇧🇴","name":{"common":"Bolivia"},"flags":{"png":"https://flagcdn.com/w320/bo.png"},"population":11673029,"region":"Americas","capital":["Sucre"],"subregion":"South America","languages":"Spanish","currencies":"Bolivian boliviano (Bs.)","borders":["ARG","BRA","CHL","PRY","PER"]},
{"cca3":"BIH","cca2":"BA","flag":"🇧🇦","name":{"common":"Bosnia and Herzegovina"},"flags":{"png":"https://flagcdn.com/w320/ba.png"},"population":3280815,"region":"Europe","capital":["Sarajevo"],"subregion":"Southern Europe","languages":"Bosnian, Croatian, Serbian","currencies":"Bosnia and Herzegovina convertible mark (KM)","borders":["HRV","MNE","SRB"]},
{"cca3":"BWA","cca2":"BW","flag":"🇧🇼","name":{"common":"Botswana"},"flags":{"png":"https://flagcdn.com/w320/bw.png"},"population":2351625,"region":"Africa","capital":["Gaborone"],"subregion":"Southern Africa","languages":"English, Tswana","currencies":"Botswana pula (P)","borders":["ZWE","ZMB","NAM","ZAF"]},
{"cca3":"BRA","cca2":"BR","flag":"🇧🇷","name":{"common":"Brazil"},"flags":{"png":"https://flagcdn.com/w320/br.png"},"population":212559409,"region":"Americas","capital":["Brasília"],"subregion":"South America","languages":"Portuguese","currencies":"Brazilian real (R$)","borders":["ARG","BOL","COL","GUF","GUY","PRY","PER","SUR","URY","VEN"]},
{"cca3":"BRN","cca2":"BN","flag":"🇧🇳","name":{"common":"Brunei"},"flags":{"png":"https://flagcdn.com/w320/bn.png"},"population":437483,"region":"Asia","capital":["Bandar Seri Begawan"],"subregion":"South-Eastern Asia","languages":"Malay","currencies":"Brunei dollar ($)","borders":["MYS"]},
{"cca3":"BGR","cca2":"BG","flag":"🇧🇬","name":{"common":"Bulgaria"},"flags":{"png":"https://flagcdn.com/w320/bg.png"},"population":6520314,"region":"Europe","capital":["Sofia"],"subregion":"Eastern Europe","languages":"Bulgarian","currencies":"Bulgarian lev (лв)","borders":["GRC","MKD","ROU","SRB","TUR"]},
{"cca3":"BFA","cca2":"BF","flag":"🇧🇫","name":{"common":"Burkina Faso"},"flags":{"png":"https://flagcdn.com/w320/bf.png"},"population":20903278,"region":"Africa","capital":["Ouagadougou"],"subregion":"Western Africa","languages":"French","currencies":"West African CFA franc (Fr)","borders":["BEN","CIV","GHA","MLI","NER","TGO"]},
{"cca3":"BDI","cca2":"BI","flag":"🇧🇮","name":{"common":"Burundi"},"flags":{"png":"https://flagcdn.com/w320/bi.png"},"population":11890781,"region":"Africa","capital":["Gitega"],"subregion":"Eastern Africa","languages":"French, Kirundi","currencies":"Burundian franc (Fr)","borders":["COD","RWA","TZA"]},
{"cca3":"CPV","cca2":"CV","flag":"🇨🇻","name":{"common":"Cape Verde"},"flags":{"png":"https://flagcdn.com/w320/cv.png"},"population":555988,"region":"Africa","capital":["Praia"],"subregion":"Western Africa","languages":"Portuguese","currencies":"Cape Verdean escudo (Esc)","borders":[]},
{"cca3":"KHM","cca2":"KH","flag":"🇰🇭","name":{"common":"Cambodia"},"flags":{"png":"https://flagcdn.com/w320/kh.png"},"population":16718965,"region":"Asia","capital":["Phnom Penh"],"subregion":"South-Eastern Asia","languages":"Khmer","currencies":"Cambodian riel (៛)","borders":["LAO","THA","VNM"]},
{"cca3":"CMR","cca2":"CM","flag":"🇨🇲","name":{"common":"Cameroon"},"flags":{"png":"https://flagcdn.com/w320/cm.png"},"population":26545864,"region":"Africa","capital":["Yaoundé"],"subregion":"Middle Africa","languages":"English, French","currencies":"Central African CFA franc (Fr)","borders":["CAF","TCD","COG","GNQ","GAB","NGA"]},
{"cca3":"CAN","cca2":"CA","flag":"🇨🇦","name":{"common":"Canada"},"flags":{"png":"https://flagcdn.com/w320/ca.png"},"population":38005238,"region":"Americas","capital":["Ottawa"],"subregion":"Northern America","languages":"English, French","currencies":"Canadian dollar ($)","borders":["USA"]},
{"cca3":"CAF","cca2":"CF","flag":"🇨🇫","name":{"common":"Central African Republic"},"flags":{"png":"https://flagcdn.com/w320/cf.png"},"population":4829764,"region":"Africa","capital":["Bangui"],"subregion":"Middle Africa","languages":"French, Sango","currencies":"Central African CFA franc (Fr)","borders":["CMR","TCD","COD","COG","SSD","SDN"]},
{"cca3":"TCD","cca2":"TD","flag":"🇹🇩","name":{"common":"Chad"},"flags":{"png":"https://flagcdn.com/w320/td.png"},"population":16425859,"region":"Africa","capital":["N'Djamena"],"subregion":"Middle Africa","languages":"Arabic, French","currencies":"Central African CFA franc (Fr)","borders":["CMR","CAF","LBY","NER","NGA","SDN"]},
{"cca3":"CHL","cca2":"CL","flag":"🇨🇱","name":{"common":"Chile"},"flags":{"png":"https://flagcdn.com/w320/cl.png"},"population":19116209,"region":"Americas","capital":["Santiago"],"subregion":"South America","languages":"Spanish","currencies":"Chilean peso ($)","borders":["ARG","BOL","PER"]},
{"cca3":"CHN","cca2":"CN","flag":"🇨🇳","name":{"common":"China"},"flags":{"png":"https://flagcdn.com/w320/cn.png"},"population":1402112000,"region":"Asia","capital":["Beijing"],"subregion":"Eastern Asia","languages":"Chinese","currencies":"Chinese yuan (¥)","borders":["AFG","BTN","IND","KAZ","PRK","KGZ","LAO","MNG","MMR","NEP","PAK","RUS","TJK","VNM"]},
{"cca3":"COL","cca2":"CO","flag":"🇨🇴","name":{"common":"Colombia"},"flags":{"png":"https://flagcdn.com/w320/co.png"},"population":50882884,"region":"Americas","capital":["Bogotá"],"subregion":"South America","languages":"Spanish","currencies":"Colombian peso ($)","borders":["BRA","ECU","PAN","PER","VEN"]},
{"cca3":"COM","cca2":"KM","flag":"🇰🇲","name":{"common":"Comoros"},"flags":{"png":"https://flagcdn.com/w320/km.png"},"population":869595,"region":"Africa","capital":["Moroni"],"subregion":"Eastern Africa","languages":"Arabic, Comorian, French","currencies":"Comorian franc (Fr)","borders":[]},
{"cca3":"COD","cca2":"CD","flag":"🇨🇩","name":{"common":"DR Congo"},"flags":{"png":"https://flagcdn.com/w320/cd.png"},"population":99010212,"region":"Africa","capital":["Kinshasa"],"subregion":"Middle Africa","languages":"French","currencies":"Congolese franc (Fr)","borders":["AGO","BDI","CAF","COG","RWA","SSD","TZA","UGA","ZMB"]},
{"cca3":"COG","cca2":"CG","flag":"🇨🇬","name":{"common":"Republic of the Congo"},"flags":{"png":"https://flagcdn.com/w320/cg.png"},"population":5518092,"region":"Africa","capital":["Brazzaville"],"subregion":"Middle Africa","languages":"French","currencies":"Central African CFA franc (Fr)","borders":["AGO","CMR","CAF","COD","GAB"]},
{"cca3":"CRI","cca2":"CR","flag":"🇨🇷","name":{"common":"Costa Rica"},"flags":{"png":"https://flagcdn.com/w320/cr.png"},"population":5094114,"region":"Americas","capital":["San José"],"subregion":"Central America","languages":"Spanish","currencies":"Costa Rican colón (₡)","borders":["NIC","PAN"]},
{"cca3":"HRV","cca2":"HR","flag":"🇭🇷","name":{"common":"Croatia"},"flags":{"png":"https://flagcdn.com/w320/hr.png"},"population":3871833,"region":"Europe","capital":["Zagreb"],"subregion":"Southern Europe","languages":"Croatian","currencies":"Euro (€)","borders":["BIH","HUN","MNE","SRB","SVN"]},
{"cca3":"CUB","cca2":"CU","flag":"🇨🇺","name":{"common":"Cuba"},"flags":{"png":"https://flagcdn.com/w320/cu.png"},"population":11326616,"region":"Americas","capital":["Havana"],"subregion":"Caribbean","languages":"Spanish","currencies":"Cuban peso ($)","borders":[]},
{"cca3":"CYP","cca2":"CY","flag":"🇨🇾","name":{"common":"Cyprus"},"flags":{"png":"https://flagcdn.com/w320/cy.png"},"population":1207361,"region":"Europe","capital":["Nicosia"],"subregion":"Southern Europe","languages":"Greek, Turkish","currencies":"Euro (€)","borders":[]},
{"cca3":"CZE","cca2":"CZ","flag":"🇨🇿","name":{"common":"Czechia"},"flags":{"png":"https://flagcdn.com/w320/cz.png"},"population":10724582,"region":"Europe","capital":["Prague"],"subregion":"Central Europe","languages":"Czech","currencies":"Czech koruna (Kč)","borders":["AUT","DEU","POL","SVK"]},
{"cca3":"DNK","cca2":"DK","flag":"🇩🇰","name":{"common":"Denmark"},"flags":{"png":"https://flagcdn.com/w320/dk.png"},"population":5831404,"region":"Europe","capital":["Copenhagen"],"subregion":"Northern Europe","languages":"Danish","currencies":"Danish krone (kr)","borders":["DEU"]},
{"cca3":"DJI","cca2":"DJ","flag":"🇩🇯","name":{"common":"Djibouti"},"flags":{"png":"https://flagcdn.com/w320/dj.png"},"population":988002,"region":"Africa","capital":["Djibouti"],"subregion":"Eastern Africa","languages":"Arabic, French","currencies":"Djiboutian franc (Fr)","borders":["ERI","ETH","SOM"]},
{"cca3":"DMA","cca2":"DM","flag":"🇩🇲","name":{"common":"Dominica"},"flags":{"png":"https://flagcdn.com/w320/dm.png"},"population":71991,"region":"Americas","capital":["Roseau"],"subregion":"Caribbean","languages":"English","currencies":"Eastern Caribbean dollar ($)","borders":[]},
{"cca3":"DOM","cca2":"DO","flag":"🇩🇴","name":{"common":"Dominican Republic"},"flags":{"png":"https://flagcdn.com/w320/do.png"},"population":10847910,"region":"Americas","capital":["Santo Domingo"],"subregion":"Caribbean","languages":"Spanish","currencies":"Dominican peso ($)","borders":["HTI"]},
{"cca3":"ECU","cca2":"EC","flag":"🇪🇨","name":{"common":"Ecuador"},"flags":{"png":"https://flagcdn.com/w320/ec.png"},"population":17643060,"region":"Americas","capital":["Quito"],"subregion":"South America","languages":"Spanish","currencies":"United States dollar ($)","borders":["COL","PER"]},
{"cca3":"EGY","cca2":"EG","flag":"🇪🇬","name":{"common":"Egypt"},"flags":{"png":"https://flagcdn.com/w320/eg.png"},"population":102334403,"region":"Africa","capital":["Cairo"],"subregion":"Northern Africa","languages":"Arabic","currencies":"Egyptian pound (£)","borders":["ISR","LBY","SDN"]},
{"cca3":"SLV","cca2":"SV","flag":"🇸🇻","name":{"common":"El Salvador"},"flags":{"png":"https://flagcdn.com/w320/sv.png"},"population":6486201,"region":"Americas","capital":["San Salvador"],"subregion":"Central America","languages":"Spanish","currencies":"United States dollar ($)","borders":["GTM","HND"]},
{"cca3":"GNQ","cca2":"GQ","flag":"🇬🇶","name":{"common":"Equatorial Guinea"},"flags":{"png":"https://flagcdn.com/w320/gq.png"},"population":1402985,"region":"Africa","capital":["Malabo"],"subregion":"Middle Africa","languages":"French, Portuguese, Spanish","currencies":"Central African CFA franc (Fr)","borders":["CMR","GAB"]},
{"cca3":"ERI","cca2":"ER","flag":"🇪🇷","name":{"common":"Eritrea"},"flags":{"png":"https://flagcdn.com/w320/er.png"},"population":3546421,"region":"Africa","capital":["Asmara"],"subregion":"Eastern Africa","languages":"Arabic, English, Tigrinya","currencies":"Eritrean nakfa (Nfk)","borders":["DJI","ETH","SDN"]},
{"cca3":"EST","cca2":"EE","flag":"🇪🇪","name":{"common":"Estonia"},"flags":{"png":"https://flagcdn.com/w320/ee.png"},"population":1331057,"region":"Europe","capital":["Tallinn"],"subregion":"Northern Europe","languages":"Estonian","currencies":"Euro (€)","borders":["LVA","RUS"]},
{"cca3":"SWZ","cca2":"SZ","flag":"🇸🇿","name":{"common":"Eswatini"},"flags":{"png":"https://flagcdn.com/w320/sz.png"},"population":1160164,"region":"Africa","capital":["Mbabane"],"subregion":"Southern Africa","languages":"English, Swati","currencies":"Swazi lilangeni (L)","borders":["MOZ","ZAF"]},
{"cca3":"ETH","cca2":"ET","flag":"🇪🇹","name":{"common":"Ethiopia"},"flags":{"png":"https://flagcdn.com/w320/et.png"},"population":114963583,"region":"Africa","capital":["Addis Ababa"],"subregion":"Eastern Africa","languages":"Amharic","currencies":"Ethiopian birr (Br)","borders":["DJI","ERI","KEN","SOM","SSD","SDN"]},
{"cca3":"FJI","cca2":"FJ","flag":"🇫🇯","name":{"common":"Fiji"},"flags":{"png":"https://flagcdn.com/w320/fj.png"},"population":896444,"region":"Oceania","capital":["Suva"],"subregion":"Melanesia","languages":"English, Fijian, Hindi","currencies":"Fijian dollar ($)","borders":[]},
{"cca3":"FIN","cca2":"FI","flag":"🇫🇮","name":{"common":"Finland"},"flags":{"png":"https://flagcdn.com/w320/fi.png"},"population":5530719,"region":"Europe","capital":["Helsinki"],"subregion":"Northern Europe","languages":"Finnish, Swedish","currencies":"Euro (€)","borders":["NOR","RUS","SWE"]},
{"cca3":"FRA","cca2":"FR","flag":"🇫🇷","name":{"common":"France"},"flags":{"png":"https://flagcdn.com/w320/fr.png"},"population":67391582,"region":"Europe","capital":["Paris"],"subregion":"Western Europe","languages":"French","currencies":"Euro (€)","borders":["AND","BEL","DEU","ITA","LUX","MCO","ESP","CHE"]},
{"cca3":"GAB","cca2":"GA","flag":"🇬🇦","name":{"common":"Gabon"},"flags":{"png":"https://flagcdn.com/w320/ga.png"},"population":2225728,"region":"Africa","capital":["Libreville"],"subregion":"Middle Africa","languages":"French","currencies":"Central African CFA franc (Fr)","borders":["CMR","COG","GNQ"]},
{"cca3":"GMB","cca2":"GM","flag":"🇬🇲","name":{"common":"Gambia"},"flags":{"png":"https://flagcdn.com/w320/gm.png"},"population":2416668,"region":"Africa","capital":["Banjul"],"subregion":"Western Africa","languages":"English","currencies":"Gambian dalasi (D)","borders":["SEN"]},
{"cca3":"GEO","cca2":"GE","flag":"🇬🇪","name":{"common":"Georgia"},"flags":{"png":"https://flagcdn.com/w320/ge.png"},"population":3714000,"region":"Asia","capital":["Tbilisi"],"subregion":"Western Asia","languages":"Georgian","currencies":"Georgian lari (₾)","borders":["ARM","AZE","RUS","TUR"]},
{"cca3":"DEU","cca2":"DE","flag":"🇩🇪","name":{"common":"Germany"},"flags":{"png":"https://flagcdn.com/w320/de.png"},"population":83240525,"region":"Europe","capital":["Berlin"],"subregion":"Western Europe","languages":"German","currencies":"Euro (€)","borders":["AUT","BEL","CZE","DNK","FRA","LUX","NLD","POL","CHE"]},
{"cca3":"GHA","cca2":"GH","flag":"🇬🇭","name":{"common":"Ghana"},"flags":{"png":"https://flagcdn.com/w320/gh.png"},"population":31072945,"region":"Africa","capital":["Accra"],"subregion":"Western Africa","languages":"English","currencies":"Ghanaian cedi (₵)","borders":["BFA","CIV","TGO"]},
{"cca3":"GRC","cca2":"GR","flag":"🇬🇷","name":{"common":"Greece"},"flags":{"png":"https://flagcdn.com/w320/gr.png"},"population":10715549,"region":"Europe","capital":["Athens"],"subregion":"Southern Europe","languages":"Greek","currencies":"Euro (€)","borders":["ALB","BGR","MKD","TUR"]},
{"cca3":"GRD","cca2":"GD","flag":"🇬🇩","name":{"common":"Grenada"},"flags":{"png":"https://flagcdn.com/w320/gd.png"},"population":112519,"region":"Americas","capital":["St. George's"],"subregion":"Caribbean","languages":"English","currencies":"Eastern Caribbean dollar ($)","borders":[]},
{"cca3":"GTM","cca2":"GT","flag":"🇬🇹","name":{"common":"Guatemala"},"flags":{"png":"https://flagcdn.com/w320/gt.png"},"population":16858333,"region":"Americas","capital":["Guatemala City"],"subregion":"Central America","languages":"Spanish","currencies":"Guatemalan quetzal (Q)","borders":["BLZ","HND","MEX","SLV"]},
{"cca3":"GIN","cca2":"GN","flag":"🇬🇳","name":{"common":"Guinea"},"flags":{"png":"https://flagcdn.com/w320/gn.png"},"population":13132792,"region":"Africa","capital":["Conakry"],"subregion":"Western Africa","languages":"French","currencies":"Guinean franc (Fr)","borders":["CIV","GNB","LBR","MLI","SEN","SLE"]},
{"cca3":"GNB","cca2":"GW","flag":"🇬🇼","name":{"common":"Guinea-Bissau"},"flags":{"png":"https://flagcdn.com/w320/gw.png"},"population":1967998,"region":"Africa","capital":["Bissau"],"subregion":"Western Africa","languages":"Portuguese","currencies":"West African CFA franc (Fr)","borders":["GIN","SEN"]},
{"cca3":"GUY","cca2":"GY","flag":"🇬🇾","name":{"common":"Guyana"},"flags":{"png":"https://flagcdn.com/w320/gy.png"},"population":786559,"region":"Americas","capital":["Georgetown"],"subregion":"South America","languages":"English","currencies":"Guyanese dollar ($)","borders":["BRA","SUR","VEN"]},
{"cca3":"HTI","cca2":"HT","flag":"🇭🇹","name":{"common":"Haiti"},"flags":{"png":"https://flagcdn.com/w320/ht.png"},"population":11402533,"region":"Americas","capital":["Port-au-Prince"],"subregion":"Caribbean","languages":"French, Haitian Creole","currencies":"Haitian gourde (G)","borders":["DOM"]},
{"cca3":"HND","cca2":"HN","flag":"🇭🇳","name":{"common":"Honduras"},"flags":{"png":"https://flagcdn.com/w320/hn.png"},"population":9904608,"region":"Americas","capital":["Tegucigalpa"],"subregion":"Central America","languages":"Spanish","currencies":"Honduran lempira (L)","borders":["GTM","NIC","SLV"]},
{"cca3":"HUN","cca2":"HU","flag":"🇭🇺","name":{"common":"Hungary"},"flags":{"png":"https://flagcdn.com/w320/hu.png"},"population":9749763,"region":"Europe","capital":["Budapest"],"subregion":"Central Europe","languages":"Hungarian","currencies":"Hungarian forint (Ft)","borders":["AUT","HRV","ROU","SRB","SVK","SVN","UKR"]},
{"cca3":"ISL","cca2":"IS","flag":"🇮🇸","name":{"common":"Iceland"},"flags":{"png":"https://flagcdn.com/w320/is.png"},"population":366425,"region":"Europe","capital":["Reykjavik"],"subregion":"Northern Europe","languages":"Icelandic","currencies":"Icelandic króna (kr)","borders":[]},
{"cca3":"IND","cca2":"IN","flag":"🇮🇳","name":{"common":"India"},"flags":{"png":"https://flagcdn.com/w320/in.png"},"population":1380004385,"region":"Asia","capital":["New Delhi"],"subregion":"Southern Asia","languages":"Hindi, English","currencies":"Indian rupee (₹)","borders":["BGD","BTN","CHN","MMR","NPL","PAK"]},
{"cca3":"IDN","cca2":"ID","flag":"🇮🇩","name":{"common":"Indonesia"},"flags":{"png":"https://flagcdn.com/w320/id.png"},"population":273523621,"region":"Asia","capital":["Jakarta"],"subregion":"South-Eastern Asia","languages":"Indonesian","currencies":"Indonesian rupiah (Rp)","borders":["TLS","MYS","PNG"]},
{"cca3":"IRN","cca2":"IR","flag":"🇮🇷","name":{"common":"Iran"},"flags":{"png":"https://flagcdn.com/w320/ir.png"},"population":83992953,"region":"Asia","capital":["Tehran"],"subregion":"Southern Asia","languages":"Persian","currencies":"Iranian rial (﷼)","borders":["AFG","ARM","AZE","IRQ","PAK","TUR","TKM"]},
{"cca3":"IRQ","cca2":"IQ","flag":"🇮🇶","name":{"common":"Iraq"},"flags":{"png":"https://flagcdn.com/w320/iq.png"},"population":40222493,"region":"Asia","capital":["Baghdad"],"subregion":"Western Asia","languages":"Arabic, Kurdish","currencies":"Iraqi dinar (ع.د)","borders":["IRN","JOR","KWT","SAU","SYR","TUR"]},
{"cca3":"IRL","cca2":"IE","flag":"🇮🇪","name":{"common":"Ireland"},"flags":{"png":"https://flagcdn.com/w320/ie.png"},"population":4994724,"region":"Europe","capital":["Dublin"],"subregion":"Northern Europe","languages":"English, Irish","currencies":"Euro (€)","borders":["GBR"]},
{"cca3":"ISR","cca2":"IL","flag":"🇮🇱","name":{"common":"Israel"},"flags":{"png":"https://flagcdn.com/w320/il.png"},"population":9216900,"region":"Asia","capital":["Jerusalem"],"subregion":"Western Asia","languages":"Hebrew","currencies":"Israeli new shekel (₪)","borders":["EGY","JOR","LBN","PSE","SYR"]},
{"cca3":"ITA","cca2":"IT","flag":"🇮🇹","name":{"common":"Italy"},"flags":{"png":"https://flagcdn.com/w320/it.png"},"population":60461828,"region":"Europe","capital":["Rome"],"subregion":"Southern Europe","languages":"Italian","currencies":"Euro (€)","borders":["AUT","FRA","SMR","SVN","CHE","VAT"]},
{"cca3":"JAM","cca2":"JM","flag":"🇯🇲","name":{"common":"Jamaica"},"flags":{"png":"https://flagcdn.com/w320/jm.png"},"population":2961161,"region":"Americas","capital":["Kingston"],"subregion":"Caribbean","languages":"English","currencies":"Jamaican dollar ($)","borders":[]},
{"cca3":"JPN","cca2":"JP","flag":"🇯🇵","name":{"common":"Japan"},"flags":{"png":"https://flagcdn.com/w320/jp.png"},"population":125836021,"region":"Asia","capital":["Tokyo"],"subregion":"Eastern Asia","languages":"Japanese","currencies":"Japanese yen (¥)","borders":[]},
{"cca3":"JOR","cca2":"JO","flag":"🇯🇴","name":{"common":"Jordan"},"flags":{"png":"https://flagcdn.com/w320/jo.png"},"population":10203140,"region":"Asia","capital":["Amman"],"subregion":"Western Asia","languages":"Arabic","currencies":"Jordanian dinar (د.ا)","borders":["IRQ","ISR","SAU","SYR"]},
{"cca3":"KAZ","cca2":"KZ","flag":"🇰🇿","name":{"common":"Kazakhstan"},"flags":{"png":"https://flagcdn.com/w320/kz.png"},"population":18754440,"region":"Asia","capital":["Astana"],"subregion":"Central Asia","languages":"Kazakh, Russian","currencies":"Kazakhstani tenge (₸)","borders":["CHN","KGZ","RUS","TKM","UZB"]},
{"cca3":"KEN","cca2":"KE","flag":"🇰🇪","name":{"common":"Kenya"},"flags":{"png":"https://flagcdn.com/w320/ke.png"},"population":53771296,"region":"Africa","capital":["Nairobi"],"subregion":"Eastern Africa","languages":"English, Swahili","currencies":"Kenyan shilling (KSh)","borders":["ETH","SOM","SSD","TZA","UGA"]},
{"cca3":"KIR","cca2":"KI","flag":"🇰🇮","name":{"common":"Kiribati"},"flags":{"png":"https://flagcdn.com/w320/ki.png"},"population":119446,"region":"Oceania","capital":["South Tarawa"],"subregion":"Micronesia","languages":"English, Gilbertese","currencies":"Australian dollar ($)","borders":[]},
{"cca3":"PRK","cca2":"KP","flag":"🇰🇵","name":{"common":"North Korea"},"flags":{"png":"https://flagcdn.com/w320/kp.png"},"population":25778815,"region":"Asia","capital":["Pyongyang"],"subregion":"Eastern Asia","languages":"Korean","currencies":"North Korean won (₩)","borders":["CHN","RUS","KOR"]},
{"cca3":"KOR","cca2":"KR","flag":"🇰🇷","name":{"common":"South Korea"},"flags":{"png":"https://flagcdn.com/w320/kr.png"},"population":51780579,"region":"Asia","capital":["Seoul"],"subregion":"Eastern Asia","languages":"Korean","currencies":"South Korean won (₩)","borders":["PRK"]},
{"cca3":"KWT","cca2":"KW","flag":"🇰🇼","name":{"common":"Kuwait"},"flags":{"png":"https://flagcdn.com/w320/kw.png"},"population":4270563,"region":"Asia","capital":["Kuwait City"],"subregion":"Western Asia","languages":"Arabic","currencies":"Kuwaiti dinar (د.ك)","borders":["IRQ","SAU"]},
{"cca3":"KGZ","cca2":"KG","flag":"🇰🇬","name":{"common":"Kyrgyzstan"},"flags":{"png":"https://flagcdn.com/w320/kg.png"},"population":6591600,"region":"Asia","capital":["Bishkek"],"subregion":"Central Asia","languages":"Kyrgyz, Russian","currencies":"Kyrgyzstani som (с)","borders":["CHN","KAZ","TJK","UZB"]},
{"cca3":"LAO","cca2":"LA","flag":"🇱🇦","name":{"common":"Laos"},"flags":{"png":"https://flagcdn.com/w320/la.png"},"population":7275556,"region":"Asia","capital":["Vientiane"],"subregion":"South-Eastern Asia","languages":"Lao","currencies":"Lao kip (₭)","borders":["CHN","KHM","MMR","THA","VNM"]},
{"cca3":"LVA","cca2":"LV","flag":"🇱🇻","name":{"common":"Latvia"},"flags":{"png":"https://flagcdn.com/w320/lv.png"},"population":1901548,"region":"Europe","capital":["Riga"],"subregion":"Northern Europe","languages":"Latvian","currencies":"Euro (€)","borders":["BLR","EST","LTU","RUS"]},
{"cca3":"LBN","cca2":"LB","flag":"🇱🇧","name":{"common":"Lebanon"},"flags":{"png":"https://flagcdn.com/w320/lb.png"},"population":6825442,"region":"Asia","capital":["Beirut"],"subregion":"Western Asia","languages":"Arabic","currencies":"Lebanese pound (ل.ل)","borders":["ISR","SYR"]},
{"cca3":"LSO","cca2":"LS","flag":"🇱🇸","name":{"common":"Lesotho"},"flags":{"png":"https://flagcdn.com/w320/ls.png"},"population":2142252,"region":"Africa","capital":["Maseru"],"subregion":"Southern Africa","languages":"English, Sotho","currencies":"Lesotho loti (L)","borders":["ZAF"]},
{"cca3":"LBR","cca2":"LR","flag":"🇱🇷","name":{"common":"Liberia"},"flags":{"png":"https://flagcdn.com/w320/lr.png"},"population":5057677,"region":"Africa","capital":["Monrovia"],"subregion":"Western Africa","languages":"English","currencies":"Liberian dollar ($)","borders":["GIN","CIV","SLE"]},
{"cca3":"LBY","cca2":"LY","flag":"🇱🇾","name":{"common":"Libya"},"flags":{"png":"https://flagcdn.com/w320/ly.png"},"population":6871287,"region":"Africa","capital":["Tripoli"],"subregion":"Northern Africa","languages":"Arabic","currencies":"Libyan dinar (ل.د)","borders":["DZA","TCD","EGY","NER","SDN","TUN"]},
{"cca3":"LIE","cca2":"LI","flag":"🇱🇮","name":{"common":"Liechtenstein"},"flags":{"png":"https://flagcdn.com/w320/li.png"},"population":38137,"region":"Europe","capital":["Vaduz"],"subregion":"Western Europe","languages":"German","currencies":"Swiss franc (Fr)","borders":["AUT","CHE"]},
{"cca3":"LTU","cca2":"LT","flag":"🇱🇹","name":{"common":"Lithuania"},"flags":{"png":"https://flagcdn.com/w320/lt.png"},"population":2794700,"region":"Europe","capital":["Vilnius"],"subregion":"Northern Europe","languages":"Lithuanian","currencies":"Euro (€)","borders":["BLR","LVA","POL","RUS"]},
{"cca3":"LUX","cca2":"LU","flag":"🇱🇺","name":{"common":"Luxembourg"},"flags":{"png":"https://flagcdn.com/w320/lu.png"},"population":632275,"region":"Europe","capital":["Luxembourg"],"subregion":"Western Europe","languages":"French, German, Luxembourgish","currencies":"Euro (€)","borders":["BEL","FRA","DEU"]},
{"cca3":"MDG","cca2":"MG","flag":"🇲🇬","name":{"common":"Madagascar"},"flags":{"png":"https://flagcdn.com/w320/mg.png"},"population":27691019,"region":"Africa","capital":["Antananarivo"],"subregion":"Eastern Africa","languages":"French, Malagasy","currencies":"Malagasy ariary (Ar)","borders":[]},
{"cca3":"MWI","cca2":"MW","flag":"🇲🇼","name":{"common":"Malawi"},"flags":{"png":"https://flagcdn.com/w320/mw.png"},"population":19129955,"region":"Africa","capital":["Lilongwe"],"subregion":"Eastern Africa","languages":"English, Chichewa","currencies":"Malawian kwacha (MK)","borders":["MOZ","TZA","ZMB"]},
{"cca3":"MYS","cca2":"MY","flag":"🇲🇾","name":{"common":"Malaysia"},"flags":{"png":"https://flagcdn.com/w320/my.png"},"population":32365998,"region":"Asia","capital":["Kuala Lumpur"],"subregion":"South-Eastern Asia","languages":"Malay","currencies":"Malaysian ringgit (RM)","borders":["BRN","IDN","THA"]},
{"cca3":"MDV","cca2":"MV","flag":"🇲🇻","name":{"common":"Maldives"},"flags":{"png":"https://flagcdn.com/w320/mv.png"},"population":540542,"region":"Asia","capital":["Malé"],"subregion":"Southern Asia","languages":"Maldivian","currencies":"Maldivian rufiyaa (ރ.)","borders":[]},
{"cca3":"MLI","cca2":"ML","flag":"🇲🇱","name":{"common":"Mali"},"flags":{"png":"https://flagcdn.com/w320/ml.png"},"population":20250834,"region":"Africa","capital":["Bamako"],"subregion":"Western Africa","languages":"French","currencies":"West African CFA franc (Fr)","borders":["DZA","BFA","GIN","MRT","NER","SEN"]},
{"cca3":"MLT","cca2":"MT","flag":"🇲🇹","name":{"common":"Malta"},"flags":{"png":"https://flagcdn.com/w320/mt.png"},"population":525285,"region":"Europe","capital":["Valletta"],"subregion":"Southern Europe","languages":"English, Maltese","currencies":"Euro (€)","borders":[]},
{"cca3":"MHL","cca2":"MH","flag":"🇲🇭","name":{"common":"Marshall Islands"},"flags":{"png":"https://flagcdn.com/w320/mh.png"},"population":42050,"region":"Oceania","capital":["Majuro"],"subregion":"Micronesia","languages":"English, Marshallese","currencies":"United States dollar ($)","borders":[]},
{"cca3":"MRT","cca2":"MR","flag":"🇲🇷","name":{"common":"Mauritania"},"flags":{"png":"https://flagcdn.com/w320/mr.png"},"population":4649660,"region":"Africa","capital":["Nouakchott"],"subregion":"Western Africa","languages":"Arabic","currencies":"Mauritanian ouguiya (UM)","borders":["DZA","MLI","SEN","ESH"]},
{"cca3":"MUS","cca2":"MU","flag":"🇲🇺","name":{"common":"Mauritius"},"flags":{"png":"https://flagcdn.com/w320/mu.png"},"population":1265740,"region":"Africa","capital":["Port Louis"],"subregion":"Eastern Africa","languages":"English","currencies":"Mauritian rupee (₨)","borders":[]},
{"cca3":"MEX","cca2":"MX","flag":"🇲🇽","name":{"common":"Mexico"},"flags":{"png":"https://flagcdn.com/w320/mx.png"},"population":128932753,"region":"Americas","capital":["Mexico City"],"subregion":"Central America","languages":"Spanish","currencies":"Mexican peso ($)","borders":["BLZ","GTM","USA"]},
{"cca3":"FSM","cca2":"FM","flag":"🇫🇲","name":{"common":"Micronesia"},"flags":{"png":"https://flagcdn.com/w320/fm.png"},"population":115021,"region":"Oceania","capital":["Palikir"],"subregion":"Micronesia","languages":"English","currencies":"United States dollar ($)","borders":[]},
{"cca3":"MDA","cca2":"MD","flag":"🇲🇩","name":{"common":"Moldova"},"flags":{"png":"https://flagcdn.com/w320/md.png"},"population":2617820,"region":"Europe","capital":["Chișinău"],"subregion":"Eastern Europe","languages":"Romanian","currencies":"Moldovan leu (L)","borders":["ROU","UKR"]},
{"cca3":"MCO","cca2":"MC","flag":"🇲🇨","name":{"common":"Monaco"},"flags":{"png":"https://flagcdn.com/w320/mc.png"},"population":39244,"region":"Europe","capital":["Monaco"],"subregion":"Western Europe","languages":"French","currencies":"Euro (€)","borders":["FRA"]},
{"cca3":"MNG","cca2":"MN","flag":"🇲🇳","name":{"common":"Mongolia"},"flags":{"png":"https://flagcdn.com/w320/mn.png"},"population":3278292,"region":"Asia","capital":["Ulaanbaatar"],"subregion":"Eastern Asia","languages":"Mongolian","currencies":"Mongolian tögrög (₮)","borders":["CHN","RUS"]},
{"cca3":"MNE","cca2":"ME","flag":"🇲🇪","name":{"common":"Montenegro"},"flags":{"png":"https://flagcdn.com/w320/me.png"},"population":621718,"region":"Europe","capital":["Podgorica"],"subregion":"Southern Europe","languages":"Serbian","currencies":"Euro (€)","borders":["ALB","BIH","HRV","KOS","SRB"]},
{"cca3":"MAR","cca2":"MA","flag":"🇲🇦","name":{"common":"Morocco"},"flags":{"png":"https://flagcdn.com/w320/ma.png"},"population":36910558,"region":"Africa","capital":["Rabat"],"subregion":"Northern Africa","languages":"Arabic, Berber","currencies":"Moroccan dirham (د.م.)","borders":["DZA","ESP","MRT","ESH"]},
{"cca3":"MOZ","cca2":"MZ","flag":"🇲🇿","name":{"common":"Mozambique"},"flags":{"png":"https://flagcdn.com/w320/mz.png"},"population":32163045,"region":"Africa","capital":["Maputo"],"subregion":"Eastern Africa","languages":"Portuguese","currencies":"Mozambican metical (MT)","borders":["MWI","ZAF","SWZ","TZA","ZMB","ZWE"]},
{"cca3":"MMR","cca2":"MM","flag":"🇲🇲","name":{"common":"Myanmar"},"flags":{"png":"https://flagcdn.com/w320/mm.png"},"population":54409794,"region":"Asia","capital":["Naypyidaw"],"subregion":"South-Eastern Asia","languages":"Burmese","currencies":"Burmese kyat (K)","borders":["BGD","CHN","IND","LAO","THA"]},
{"cca3":"NAM","cca2":"NA","flag":"🇳🇦","name":{"common":"Namibia"},"flags":{"png":"https://flagcdn.com/w320/na.png"},"population":2530592,"region":"Africa","capital":["Windhoek"],"subregion":"Southern Africa","languages":"Afrikaans, German, English","currencies":"Namibian dollar ($)","borders":["AGO","BWA","ZAF","ZMB"]},
{"cca3":"NRU","cca2":"NR","flag":"🇳🇷","name":{"common":"Nauru"},"flags":{"png":"https://flagcdn.com/w320/nr.png"},"population":10834,"region":"Oceania","capital":["Yaren"],"subregion":"Micronesia","languages":"English, Nauru","currencies":"Australian dollar ($)","borders":[]},
{"cca3":"NPL","cca2":"NP","flag":"🇳🇵","name":{"common":"Nepal"},"flags":{"png":"https://flagcdn.com/w320/np.png"},"population":29136808,"region":"Asia","capital":["Kathmandu"],"subregion":"Southern Asia","languages":"Nepali","currencies":"Nepalese rupee (₨)","borders":["CHN","IND"]},
{"cca3":"NLD","cca2":"NL","flag":"🇳🇱","name":{"common":"Netherlands"},"flags":{"png":"https://flagcdn.com/w320/nl.png"},"population":17441139,"region":"Europe","capital":["Amsterdam"],"subregion":"Western Europe","languages":"Dutch","currencies":"Euro (€)","borders":["BEL","DEU"]},
{"cca3":"NZL","cca2":"NZ","flag":"🇳🇿","name":{"common":"New Zealand"},"flags":{"png":"https://flagcdn.com/w320/nz.png"},"population":5084300,"region":"Oceania","capital":["Wellington"],"subregion":"Australia and New Zealand","languages":"English, Māori","currencies":"New Zealand dollar ($)","borders":[]},
{"cca3":"NIC","cca2":"NI","flag":"🇳🇮","name":{"common":"Nicaragua"},"flags":{"png":"https://flagcdn.com/w320/ni.png"},"population":6624554,"region":"Americas","capital":["Managua"],"subregion":"Central America","languages":"Spanish","currencies":"Nicaraguan córdoba (C$)","borders":["CRI","HND"]},
{"cca3":"NER","cca2":"NE","flag":"🇳🇪","name":{"common":"Niger"},"flags":{"png":"https://flagcdn.com/w320/ne.png"},"population":24206636,"region":"Africa","capital":["Niamey"],"subregion":"Western Africa","languages":"French","currencies":"West African CFA franc (Fr)","borders":["DZA","BEN","BFA","TCD","LBY","MLI","NGA"]},
{"cca3":"NGA","cca2":"NG","flag":"🇳🇬","name":{"common":"Nigeria"},"flags":{"png":"https://flagcdn.com/w320/ng.png"},"population":206139587,"region":"Africa","capital":["Abuja"],"subregion":"Western Africa","languages":"English","currencies":"Nigerian naira (₦)","borders":["BEN","CMR","TCD","NER"]},
{"cca3":"MKD","cca2":"MK","flag":"🇲🇰","name":{"common":"North Macedonia"},"flags":{"png":"https://flagcdn.com/w320/mk.png"},"population":2077132,"region":"Europe","capital":["Skopje"],"subregion":"Southern Europe","languages":"Macedonian","currencies":"Macedonian denar (den)","borders":["ALB","BGR","GRC","KOS","SRB"]},
{"cca3":"NOR","cca2":"NO","flag":"🇳🇴","name":{"common":"Norway"},"flags":{"png":"https://flagcdn.com/w320/no.png"},"population":5379475,"region":"Europe","capital":["Oslo"],"subregion":"Northern Europe","languages":"Norwegian","currencies":"Norwegian krone (kr)","borders":["FIN","RUS","SWE"]},
{"cca3":"OMN","cca2":"OM","flag":"🇴🇲","name":{"common":"Oman"},"flags":{"png":"https://flagcdn.com/w320/om.png"},"population":4520471,"region":"Asia","capital":["Muscat"],"subregion":"Western Asia","languages":"Arabic","currencies":"Omani rial (ر.ع.)","borders":["SAU","ARE","YEM"]},
{"cca3":"PAK","cca2":"PK","flag":"🇵🇰","name":{"common":"Pakistan"},"flags":{"png":"https://flagcdn.com/w320/pk.png"},"population":220892331,"region":"Asia","capital":["Islamabad"],"subregion":"Southern Asia","languages":"English, Urdu","currencies":"Pakistani rupee (₨)","borders":["AFG","CHN","IND","IRN"]},
{"cca3":"PLW","cca2":"PW","flag":"🇵🇼","name":{"common":"Palau"},"flags":{"png":"https://flagcdn.com/w320/pw.png"},"population":18092,"region":"Oceania","capital":["Ngerulmud"],"subregion":"Micronesia","languages":"English, Palauan","currencies":"United States dollar ($)","borders":[]},
{"cca3":"PAN","cca2":"PA","flag":"🇵🇦","name":{"common":"Panama"},"flags":{"png":"https://flagcdn.com/w320/pa.png"},"population":4351267,"region":"Americas","capital":["Panama City"],"subregion":"Central America","languages":"Spanish","currencies":"Panamanian balboa (B/.)","borders":["COL","CRI"]},
{"cca3":"PNG","cca2":"PG","flag":"🇵🇬","name":{"common":"Papua New Guinea"},"flags":{"png":"https://flagcdn.com/w320/pg.png"},"population":9119000,"region":"Oceania","capital":["Port Moresby"],"subregion":"Melanesia","languages":"English","currencies":"Papua New Guinean kina (K)","borders":["IDN"]},
{"cca3":"PRY","cca2":"PY","flag":"🇵🇾","name":{"common":"Paraguay"},"flags":{"png":"https://flagcdn.com/w320/py.png"},"population":7132530,"region":"Americas","capital":["Asunción"],"subregion":"South America","languages":"Guaraní, Spanish","currencies":"Paraguayan guaraní (₲)","borders":["ARG","BOL","BRA"]},
{"cca3":"PER","cca2":"PE","flag":"🇵🇪","name":{"common":"Peru"},"flags":{"png":"https://flagcdn.com/w320/pe.png"},"population":32971846,"region":"Americas","capital":["Lima"],"subregion":"South America","languages":"Aymara, Quechua, Spanish","currencies":"Peruvian sol (S/.)","borders":["BOL","BRA","CHL","COL","ECU"]},
{"cca3":"PHL","cca2":"PH","flag":"🇵🇭","name":{"common":"Philippines"},"flags":{"png":"https://flagcdn.com/w320/ph.png"},"population":109581085,"region":"Asia","capital":["Manila"],"subregion":"South-Eastern Asia","languages":"English, Filipino","currencies":"Philippine peso (₱)","borders":[]},
{"cca3":"POL","cca2":"PL","flag":"🇵🇱","name":{"common":"Poland"},"flags":{"png":"https://flagcdn.com/w320/pl.png"},"population":37950802,"region":"Europe","capital":["Warsaw"],"subregion":"Central Europe","languages":"Polish","currencies":"Polish złoty (zł)","borders":["BLR","CZE","DEU","LTU","RUS","SVK","UKR"]},
{"cca3":"PRT","cca2":"PT","flag":"🇵🇹","name":{"common":"Portugal"},"flags":{"png":"https://flagcdn.com/w320/pt.png"},"population":10305564,"region":"Europe","capital":["Lisbon"],"subregion":"Southern Europe","languages":"Portuguese","currencies":"Euro (€)","borders":["ESP"]},
{"cca3":"QAT","cca2":"QA","flag":"🇶🇦","name":{"common":"Qatar"},"flags":{"png":"https://flagcdn.com/w320/qa.png"},"population":2881060,"region":"Asia","capital":["Doha"],"subregion":"Western Asia","languages":"Arabic","currencies":"Qatari riyal (ر.ق)","borders":["SAU"]},
{"cca3":"ROU","cca2":"RO","flag":"🇷🇴","name":{"common":"Romania"},"flags":{"png":"https://flagcdn.com/w320/ro.png"},"population":19286123,"region":"Europe","capital":["Bucharest"],"subregion":"Eastern Europe","languages":"Romanian","currencies":"Romanian leu (lei)","borders":["BGR","HUN","MDA","SRB","UKR"]},
{"cca3":"RUS","cca2":"RU","flag":"🇷🇺","name":{"common":"Russia"},"flags":{"png":"https://flagcdn.com/w320/ru.png"},"population":144104080,"region":"Europe","capital":["Moscow"],"subregion":"Eastern Europe","languages":"Russian","currencies":"Russian ruble (₽)","borders":["AZE","BLR","CHN","EST","FIN","GEO","KAZ","PRK","LVA","LTU","MNG","NOR","POL","UKR"]},
{"cca3":"RWA","cca2":"RW","flag":"🇷🇼","name":{"common":"Rwanda"},"flags":{"png":"https://flagcdn.com/w320/rw.png"},"population":12952218,"region":"Africa","capital":["Kigali"],"subregion":"Eastern Africa","languages":"English, French, Kinyarwanda","currencies":"Rwandan franc (Fr)","borders":["BDI","COD","TZA","UGA"]},
{"cca3":"KNA","cca2":"KN","flag":"🇰🇳","name":{"common":"Saint Kitts and Nevis"},"flags":{"png":"https://flagcdn.com/w320/kn.png"},"population":53192,"region":"Americas","capital":["Basseterre"],"subregion":"Caribbean","languages":"English","currencies":"Eastern Caribbean dollar ($)","borders":[]},
{"cca3":"LCA","cca2":"LC","flag":"🇱🇨","name":{"common":"Saint Lucia"},"flags":{"png":"https://flagcdn.com/w320/lc.png"},"population":183629,"region":"Americas","capital":["Castries"],"subregion":"Caribbean","languages":"English","currencies":"Eastern Caribbean dollar ($)","borders":[]},
{"cca3":"VCT","cca2":"VC","flag":"🇻🇨","name":{"common":"Saint Vincent and the Grenadines"},"flags":{"png":"https://flagcdn.com/w320/vc.png"},"population":110947,"region":"Americas","capital":["Kingstown"],"subregion":"Caribbean","languages":"English","currencies":"Eastern Caribbean dollar ($)","borders":[]},
{"cca3":"WSM","cca2":"WS","flag":"🇼🇸","name":{"common":"Samoa"},"flags":{"png":"https://flagcdn.com/w320/ws.png"},"population":198410,"region":"Oceania","capital":["Apia"],"subregion":"Polynesia","languages":"English, Samoan","currencies":"Samoan tālā (T)","borders":[]},
{"cca3":"SMR","cca2":"SM","flag":"🇸🇲","name":{"common":"San Marino"},"flags":{"png":"https://flagcdn.com/w320/sm.png"},"population":33938,"region":"Europe","capital":["City of San Marino"],"subregion":"Southern Europe","languages":"Italian","currencies":"Euro (€)","borders":["ITA"]},
{"cca3":"STP","cca2":"ST","flag":"🇸🇹","name":{"common":"São Tomé and Príncipe"},"flags":{"png":"https://flagcdn.com/w320/st.png"},"population":219161,"region":"Africa","capital":["São Tomé"],"subregion":"Middle Africa","languages":"Portuguese","currencies":"São Tomé and Príncipe dobra (Db)","borders":[]},
{"cca3":"SAU","cca2":"SA","flag":"🇸🇦","name":{"common":"Saudi Arabia"},"flags":{"png":"https://flagcdn.com/w320/sa.png"},"population":34813867,"region":"Asia","capital":["Riyadh"],"subregion":"Western Asia","languages":"Arabic","currencies":"Saudi riyal (ر.س)","borders":["IRQ","JOR","KWT","OMN","QAT","ARE","YEM"]},
{"cca3":"SEN","cca2":"SN","flag":"🇸🇳","name":{"common":"Senegal"},"flags":{"png":"https://flagcdn.com/w320/sn.png"},"population":16743930,"region":"Africa","capital":["Dakar"],"subregion":"Western Africa","languages":"French","currencies":"West African CFA franc (Fr)","borders":["GMB","GIN","GNB","MLI","MRT"]},
{"cca3":"SRB","cca2":"RS","flag":"🇷🇸","name":{"common":"Serbia"},"flags":{"png":"https://flagcdn.com/w320/rs.png"},"population":6804596,"region":"Europe","capital":["Belgrade"],"subregion":"Southern Europe","languages":"Serbian","currencies":"Serbian dinar (din)","borders":["BIH","BGR","HRV","HUN","XKX","MKD","MNE","ROU"]},
{"cca3":"SYC","cca2":"SC","flag":"🇸🇨","name":{"common":"Seychelles"},"flags":{"png":"https://flagcdn.com/w320/sc.png"},"population":98462,"region":"Africa","capital":["Victoria"],"subregion":"Eastern Africa","languages":"English, French, Seychellois Creole","currencies":"Seychellois rupee (₨)","borders":[]},
{"cca3":"SLE","cca2":"SL","flag":"🇸🇱","name":{"common":"Sierra Leone"},"flags":{"png":"https://flagcdn.com/w320/sl.png"},"population":7976985,"region":"Africa","capital":["Freetown"],"subregion":"Western Africa","languages":"English","currencies":"Sierra Leonean leone (Le)","borders":["GIN","LBR"]},
{"cca3":"SGP","cca2":"SG","flag":"🇸🇬","name":{"common":"Singapore"},"flags":{"png":"https://flagcdn.com/w320/sg.png"},"population":5685807,"region":"Asia","capital":["Singapore"],"subregion":"South-Eastern Asia","languages":"Chinese, English, Malay, Tamil","currencies":"Singapore dollar ($)","borders":[]},
{"cca3":"SVK","cca2":"SK","flag":"🇸🇰","name":{"common":"Slovakia"},"flags":{"png":"https://flagcdn.com/w320/sk.png"},"population":5459642,"region":"Europe","capital":["Bratislava"],"subregion":"Central Europe","languages":"Slovak","currencies":"Euro (€)","borders":["AUT","CZE","HUN","POL","UKR"]},
{"cca3":"SVN","cca2":"SI","flag":"🇸🇮","name":{"common":"Slovenia"},"flags":{"png":"https://flagcdn.com/w320/si.png"},"population":2100126,"region":"Europe","capital":["Ljubljana"],"subregion":"Central Europe","languages":"Slovenian","currencies":"Euro (€)","borders":["AUT","HRV","ITA","HUN"]},
{"cca3":"SLB","cca2":"SB","flag":"🇸🇧","name":{"common":"Solomon Islands"},"flags":{"png":"https://flagcdn.com/w320/sb.png"},"population":720679,"region":"Oceania","capital":["Honiara"],"subregion":"Melanesia","languages":"English","currencies":"Solomon Islands dollar ($)","borders":[]},
{"cca3":"SOM","cca2":"SO","flag":"🇸🇴","name":{"common":"Somalia"},"flags":{"png":"https://flagcdn.com/w320/so.png"},"population":15893219,"region":"Africa","capital":["Mogadishu"],"subregion":"Eastern Africa","languages":"Arabic, Somali","currencies":"Somali shilling (Sh)","borders":["DJI","ETH","KEN"]},
{"cca3":"ZAF","cca2":"ZA","flag":"🇿🇦","name":{"common":"South Africa"},"flags":{"png":"https://flagcdn.com/w320/za.png"},"population":59308690,"region":"Africa","capital":["Pretoria"],"subregion":"Southern Africa","languages":"Afrikaans, English, Zulu","currencies":"South African rand (R)","borders":["BWA","LSO","MOZ","NAM","SWZ","ZWE"]},
{"cca3":"SSD","cca2":"SS","flag":"🇸🇸","name":{"common":"South Sudan"},"flags":{"png":"https://flagcdn.com/w320/ss.png"},"population":11193729,"region":"Africa","capital":["Juba"],"subregion":"Eastern Africa","languages":"English","currencies":"South Sudanese pound (£)","borders":["CAF","COD","ETH","KEN","SDN","UGA"]},
{"cca3":"ESP","cca2":"ES","flag":"🇪🇸","name":{"common":"Spain"},"flags":{"png":"https://flagcdn.com/w320/es.png"},"population":47351567,"region":"Europe","capital":["Madrid"],"subregion":"Southern Europe","languages":"Spanish","currencies":"Euro (€)","borders":["AND","FRA","GIB","PRT","MAR"]},
{"cca3":"LKA","cca2":"LK","flag":"🇱🇰","name":{"common":"Sri Lanka"},"flags":{"png":"https://flagcdn.com/w320/lk.png"},"population":21919000,"region":"Asia","capital":["Sri Jayawardenepura Kotte"],"subregion":"Southern Asia","languages":"Sinhala, Tamil","currencies":"Sri Lankan rupee (Rs)","borders":[]},
{"cca3":"SDN","cca2":"SD","flag":"🇸🇩","name":{"common":"Sudan"},"flags":{"png":"https://flagcdn.com/w320/sd.png"},"population":43849269,"region":"Africa","capital":["Khartoum"],"subregion":"Northern Africa","languages":"Arabic, English","currencies":"Sudanese pound (£)","borders":["CAF","TCD","EGY","ERI","ETH","LBY","SSD"]},
{"cca3":"SUR","cca2":"SR","flag":"🇸🇷","name":{"common":"Suriname"},"flags":{"png":"https://flagcdn.com/w320/sr.png"},"population":586634,"region":"Americas","capital":["Paramaribo"],"subregion":"South America","languages":"Dutch","currencies":"Surinamese dollar ($)","borders":["BRA","GUF","GUY"]},
{"cca3":"SWE","cca2":"SE","flag":"🇸🇪","name":{"common":"Sweden"},"flags":{"png":"https://flagcdn.com/w320/se.png"},"population":10353442,"region":"Europe","capital":["Stockholm"],"subregion":"Northern Europe","languages":"Swedish","currencies":"Swedish krona (kr)","borders":["FIN","NOR"]},
{"cca3":"CHE","cca2":"CH","flag":"🇨🇭","name":{"common":"Switzerland"},"flags":{"png":"https://flagcdn.com/w320/ch.png"},"population":8654622,"region":"Europe","capital":["Bern"],"subregion":"Western Europe","languages":"French, German, Italian","currencies":"Swiss franc (Fr)","borders":["AUT","FRA","ITA","LIE","DEU"]},
{"cca3":"SYR","cca2":"SY","flag":"🇸🇾","name":{"common":"Syria"},"flags":{"png":"https://flagcdn.com/w320/sy.png"},"population":17500657,"region":"Asia","capital":["Damascus"],"subregion":"Western Asia","languages":"Arabic","currencies":"Syrian pound (£)","borders":["IRQ","ISR","JOR","LBN","TUR"]},
{"cca3":"TWN","cca2":"TW","flag":"🇹🇼","name":{"common":"Taiwan"},"flags":{"png":"https://flagcdn.com/w320/tw.png"},"population":23503349,"region":"Asia","capital":["Taipei"],"subregion":"Eastern Asia","languages":"Chinese","currencies":"New Taiwan dollar ($)","borders":[]},
{"cca3":"TJK","cca2":"TJ","flag":"🇹🇯","name":{"common":"Tajikistan"},"flags":{"png":"https://flagcdn.com/w320/tj.png"},"population":9537645,"region":"Asia","capital":["Dushanbe"],"subregion":"Central Asia","languages":"Russian, Tajik","currencies":"Tajikistani somoni (SM)","borders":["AFG","CHN","KGZ","UZB"]},
{"cca3":"TZA","cca2":"TZ","flag":"🇹🇿","name":{"common":"Tanzania"},"flags":{"png":"https://flagcdn.com/w320/tz.png"},"population":59734213,"region":"Africa","capital":["Dodoma"],"subregion":"Eastern Africa","languages":"English, Swahili","currencies":"Tanzanian shilling (Sh)","borders":["BDI","COD","KEN","MWI","MOZ","RWA","UGA","ZMB"]},
{"cca3":"THA","cca2":"TH","flag":"🇹🇭","name":{"common":"Thailand"},"flags":{"png":"https://flagcdn.com/w320/th.png"},"population":69799978,"region":"Asia","capital":["Bangkok"],"subregion":"South-Eastern Asia","languages":"Thai","currencies":"Thai baht (฿)","borders":["KHM","LAO","MYS","MMR"]},
{"cca3":"TLS","cca2":"TL","flag":"🇹🇱","name":{"common":"Timor-Leste"},"flags":{"png":"https://flagcdn.com/w320/tl.png"},"population":1318442,"region":"Asia","capital":["Dili"],"subregion":"South-Eastern Asia","languages":"Portuguese, Tetum","currencies":"United States dollar ($)","borders":["IDN"]},
{"cca3":"TGO","cca2":"TG","flag":"🇹🇬","name":{"common":"Togo"},"flags":{"png":"https://flagcdn.com/w320/tg.png"},"population":8278737,"region":"Africa","capital":["Lomé"],"subregion":"Western Africa","languages":"French","currencies":"West African CFA franc (Fr)","borders":["BEN","BFA","GHA"]},
{"cca3":"TON","cca2":"TO","flag":"🇹🇴","name":{"common":"Tonga"},"flags":{"png":"https://flagcdn.com/w320/to.png"},"population":105695,"region":"Oceania","capital":["Nukuʻalofa"],"subregion":"Polynesia","languages":"English, Tongan","currencies":"Tongan paʻanga (T$)","borders":[]},
{"cca3":"TTO","cca2":"TT","flag":"🇹🇹","name":{"common":"Trinidad and Tobago"},"flags":{"png":"https://flagcdn.com/w320/tt.png"},"population":1399491,"region":"Americas","capital":["Port of Spain"],"subregion":"Caribbean","languages":"English","currencies":"Trinidad and Tobago dollar ($)","borders":[]},
{"cca3":"TUN","cca2":"TN","flag":"🇹🇳","name":{"common":"Tunisia"},"flags":{"png":"https://flagcdn.com/w320/tn.png"},"population":11818618,"region":"Africa","capital":["Tunis"],"subregion":"Northern Africa","languages":"Arabic","currencies":"Tunisian dinar (د.ت)","borders":["DZA","LBY"]},
{"cca3":"TUR","cca2":"TR","flag":"🇹🇷","name":{"common":"Turkey"},"flags":{"png":"https://flagcdn.com/w320/tr.png"},"population":84339067,"region":"Asia","capital":["Ankara"],"subregion":"Western Asia","languages":"Turkish","currencies":"Turkish lira (₺)","borders":["ARM","AZE","BGR","GEO","GRC","IRN","IRQ","SYR"]},
{"cca3":"TKM","cca2":"TM","flag":"🇹🇲","name":{"common":"Turkmenistan"},"flags":{"png":"https://flagcdn.com/w320/tm.png"},"population":6031187,"region":"Asia","capital":["Ashgabat"],"subregion":"Central Asia","languages":"Russian, Turkmen","currencies":"Turkmenistan manat (T)","borders":["AFG","IRN","KAZ","UZB"]},
{"cca3":"TUV","cca2":"TV","flag":"🇹🇻","name":{"common":"Tuvalu"},"flags":{"png":"https://flagcdn.com/w320/tv.png"},"population":11792,"region":"Oceania","capital":["Funafuti"],"subregion":"Polynesia","languages":"English, Tuvaluan","currencies":"Australian dollar ($)","borders":[]},
{"cca3":"UGA","cca2":"UG","flag":"🇺🇬","name":{"common":"Uganda"},"flags":{"png":"https://flagcdn.com/w320/ug.png"},"population":45741000,"region":"Africa","capital":["Kampala"],"subregion":"Eastern Africa","languages":"English, Swahili","currencies":"Ugandan shilling (Sh)","borders":["COD","KEN","RWA","SSD","TZA"]},
{"cca3":"UKR","cca2":"UA","flag":"🇺🇦","name":{"common":"Ukraine"},"flags":{"png":"https://flagcdn.com/w320/ua.png"},"population":44134693,"region":"Europe","capital":["Kyiv"],"subregion":"Eastern Europe","languages":"Ukrainian","currencies":"Ukrainian hryvnia (₴)","borders":["BLR","HUN","MDA","POL","ROU","RUS","SVK"]},
{"cca3":"ARE","cca2":"AE","flag":"🇦🇪","name":{"common":"United Arab Emirates"},"flags":{"png":"https://flagcdn.com/w320/ae.png"},"population":9890400,"region":"Asia","capital":["Abu Dhabi"],"subregion":"Western Asia","languages":"Arabic","currencies":"UAE dirham (د.إ)","borders":["OMN","SAU"]},
{"cca3":"GBR","cca2":"GB","flag":"🇬🇧","name":{"common":"United Kingdom"},"flags":{"png":"https://flagcdn.com/w320/gb.png"},"population":67886011,"region":"Europe","capital":["London"],"subregion":"Northern Europe","languages":"English","currencies":"British pound (£)","borders":["IRL"]},
{"cca3":"USA","cca2":"US","flag":"🇺🇸","name":{"common":"United States"},"flags":{"png":"https://flagcdn.com/w320/us.png"},"population":331002651,"region":"Americas","capital":["Washington, D.C."],"subregion":"Northern America","languages":"English","currencies":"United States dollar ($)","borders":["CAN","MEX"]},
{"cca3":"URY","cca2":"UY","flag":"🇺🇾","name":{"common":"Uruguay"},"flags":{"png":"https://flagcdn.com/w320/uy.png"},"population":3473727,"region":"Americas","capital":["Montevideo"],"subregion":"South America","languages":"Spanish","currencies":"Uruguayan peso ($)","borders":["ARG","BRA"]},
{"cca3":"UZB","cca2":"UZ","flag":"🇺🇿","name":{"common":"Uzbekistan"},"flags":{"png":"https://flagcdn.com/w320/uz.png"},"population":34915100,"region":"Asia","capital":["Tashkent"],"subregion":"Central Asia","languages":"Russian, Uzbek","currencies":"Uzbekistani soʻm (so'm)","borders":["AFG","KAZ","KGZ","TJK","TKM"]},
{"cca3":"VUT","cca2":"VU","flag":"🇻🇺","name":{"common":"Vanuatu"},"flags":{"png":"https://flagcdn.com/w320/vu.png"},"population":307145,"region":"Oceania","capital":["Port Vila"],"subregion":"Melanesia","languages":"Bislama, English, French","currencies":"Vanuatu vatu (Vt)","borders":[]},
{"cca3":"VEN","cca2":"VE","flag":"🇻🇪","name":{"common":"Venezuela"},"flags":{"png":"https://flagcdn.com/w320/ve.png"},"population":28435943,"region":"Americas","capital":["Caracas"],"subregion":"South America","languages":"Spanish","currencies":"Venezuelan bolívar soberano (Bs.S)","borders":["BRA","COL","GUY"]},
{"cca3":"VNM","cca2":"VN","flag":"🇻🇳","name":{"common":"Vietnam"},"flags":{"png":"https://flagcdn.com/w320/vn.png"},"population":97338583,"region":"Asia","capital":["Hanoi"],"subregion":"South-Eastern Asia","languages":"Vietnamese","currencies":"Vietnamese đồng (₫)","borders":["CHN","LAO","KHM"]},
{"cca3":"YEM","cca2":"YE","flag":"🇾🇪","name":{"common":"Yemen"},"flags":{"png":"https://flagcdn.com/w320/ye.png"},"population":29825968,"region":"Asia","capital":["Sana'a"],"subregion":"Western Asia","languages":"Arabic","currencies":"Yemeni rial (﷼)","borders":["OMN","SAU"]},
{"cca3":"ZMB","cca2":"ZM","flag":"🇿🇲","name":{"common":"Zambia"},"flags":{"png":"https://flagcdn.com/w320/zm.png"},"population":18383956,"region":"Africa","capital":["Lusaka"],"subregion":"Eastern Africa","languages":"English","currencies":"Zambian kwacha (ZK)","borders":["AGO","BWA","COD","MWI","MOZ","NAM","TZA","ZWE"]},
{"cca3":"ZWE","cca2":"ZW","flag":"🇿🇼","name":{"common":"Zimbabwe"},"flags":{"png":"https://flagcdn.com/w320/zw.png"},"population":14862927,"region":"Africa","capital":["Harare"],"subregion":"Eastern Africa","languages":"Chewa, English, Ndebele, Shona","currencies":"Zimbabwean dollar ($)","borders":["BWA","MOZ","ZAF","ZMB"]}
];

/* ─── UTILS ──────────────────────────────────────────────────────── */
const formatPop = (n) => {
  if (!n) return "—";
  if (n >= 1e9) return (n / 1e9).toFixed(1) + "B";
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(0) + "K";
  return n.toLocaleString();
};

const REGION_STYLES = {
  Africa:   { bg: "bg-amber-400/10",   text: "text-amber-400",   border: "border-amber-400/30"   },
  Asia:     { bg: "bg-emerald-400/10", text: "text-emerald-400", border: "border-emerald-400/30" },
  Europe:   { bg: "bg-slate-400/10",   text: "text-slate-300",   border: "border-slate-400/30"   },
  Americas: { bg: "bg-rose-400/10",    text: "text-rose-400",    border: "border-rose-400/30"    },
  Oceania:  { bg: "bg-sky-400/10",     text: "text-sky-400",     border: "border-sky-400/30"     },
  Antarctic:{ bg: "bg-blue-300/10",    text: "text-blue-300",    border: "border-blue-300/30"    },
};

const getRegionStyle = (region) =>
  REGION_STYLES[region] || { bg: "bg-white/5", text: "text-gray-400", border: "border-white/10" };

const highlight = (text, query) => {
  if (!query) return text;
  const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"));
  return parts.map((p, i) =>
    p.toLowerCase() === query.toLowerCase()
      ? <mark key={i} className="bg-white text-black rounded-sm px-0.5">{p}</mark>
      : p
  );
};

/* ─── SKELETON CARD ──────────────────────────────────────────────── */
const SkeletonCard = () => (
  <div className="rounded-2xl border border-white/5 bg-[#141414] overflow-hidden animate-pulse">
    <div className="h-40 bg-white/5" />
    <div className="p-5 space-y-3">
      <div className="h-4 bg-white/5 rounded-full w-2/3" />
      <div className="h-3 bg-white/5 rounded-full w-4/5" />
      <div className="h-3 bg-white/5 rounded-full w-1/2" />
    </div>
  </div>
);

/* ─── COUNTRY CARD ───────────────────────────────────────────────── */
const CountryCard = ({ country, isFav, onFavToggle, onOpen, searchQuery, isDark }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false });
  const cardRef = useRef(null);
  const name = country.name?.common || "Unknown";
  const flagUrl = country.flags?.png || "";
  const emoji = country.flag || "";
  const region = country.region || "—";
  const rs = getRegionStyle(region);

  const handleMouseMove = (e) => {
    const r = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x, y, active: true });
  };
  const handleMouseLeave = () => setTilt({ x: 0, y: 0, active: false });

  const cardStyle = tilt.active
    ? { transform: `translateY(-6px) scale(1.01) perspective(600px) rotateY(${tilt.x * 8}deg) rotateX(${-tilt.y * 8}deg)` }
    : {};

  return (
    <div
      ref={cardRef}
      onClick={() => onOpen(country.cca3)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ ...cardStyle, transition: tilt.active ? "none" : "all 0.3s cubic-bezier(0.4,0,0.2,1)" }}
      className={`
        group relative rounded-2xl border cursor-pointer overflow-hidden
        ${isDark
          ? "bg-[#141414] border-white/5 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
          : "bg-white border-black/5 hover:border-black/15 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
        }
        hover:-translate-y-1.5 hover:scale-[1.01]
      `}
    >
      {/* Flag */}
      <div className="relative h-40 overflow-hidden bg-white/5">
        {flagUrl ? (
          <img
            src={flagUrl}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => { e.target.style.display = "none"; }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">{emoji}</div>
        )}
        {/* Fav button */}
        <button
          onClick={(e) => { e.stopPropagation(); onFavToggle(country.cca3); }}
          className={`
            absolute top-2.5 left-2.5 w-8 h-8 rounded-full flex items-center justify-center text-sm
            backdrop-blur-md border transition-all duration-200 z-10
            ${isFav
              ? "bg-red-500/20 border-red-500/50 text-red-400"
              : "bg-black/30 border-white/10 text-white/50 hover:bg-red-500/20 hover:border-red-500/50 hover:text-red-400"
            }
          `}
        >
          {isFav ? "♥" : "♡"}
        </button>
        {/* Region badge */}
        <span className={`absolute top-2.5 right-2.5 text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full border backdrop-blur-md ${rs.bg} ${rs.text} ${rs.border}`}>
          {region}
        </span>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className={`font-bold text-base mb-3 tracking-tight leading-tight ${isDark ? "text-white" : "text-gray-900"}`}
          style={{ fontFamily: "'Syne', sans-serif" }}>
          {highlight(name, searchQuery)}
        </h3>
        <div className="space-y-1.5">
          <div className="flex gap-2 text-sm">
            <span className={`${isDark ? "text-gray-600" : "text-gray-400"} w-20 shrink-0 text-xs`}>Population</span>
            <span className={`${isDark ? "text-gray-400" : "text-gray-600"} text-xs`}>{formatPop(country.population)}</span>
          </div>
          <div className="flex gap-2 text-sm">
            <span className={`${isDark ? "text-gray-600" : "text-gray-400"} w-20 shrink-0 text-xs`}>Capital</span>
            <span className={`${isDark ? "text-gray-400" : "text-gray-600"} text-xs truncate`}>{country.capital?.[0] || "—"}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── DETAIL PAGE ────────────────────────────────────────────────── */
const DetailPage = ({ country, allCountries, onClose, favorites, onFavToggle, onBorderClick, isDark }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  if (!country) return null;
  const name = country.name?.common || "";
  const flagUrl = country.flags?.png || "";
  const emoji = country.flag || "";
  const isFav = favorites.includes(country.cca3);
  const langs = typeof country.languages === "string" ? country.languages : country.languages ? Object.values(country.languages).join(", ") : "—";
  const currencies = typeof country.currencies === "string" ? country.currencies : country.currencies ? Object.values(country.currencies).map(c => `${c.name}${c.symbol ? ` (${c.symbol})` : ""}`).join(", ") : "—";
  const borders = country.borders || [];

  return (
    <div
      className={`fixed inset-0 z-50 overflow-y-auto ${isDark ? "bg-[#0a0a0a]" : "bg-gray-50"}`}
      style={{ animation: "fadeIn 0.3s ease" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-14">
        {/* Back */}
        <button
          onClick={onClose}
          className={`
            inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl border text-sm font-medium mb-10
            transition-all duration-200 hover:-translate-x-1
            ${isDark
              ? "bg-white/5 border-white/10 text-gray-300 hover:border-white/20 hover:text-white"
              : "bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900"
            }
          `}
        >
          <span>←</span> Back to Explorer
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Flag */}
          <div className={`rounded-2xl overflow-hidden shadow-2xl aspect-[3/2] ${isDark ? "shadow-black/60" : "shadow-black/15"}`}>
            {flagUrl
              ? <img src={flagUrl} alt={name} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = "none"; }} />
              : <div className="w-full h-full flex items-center justify-center text-9xl bg-white/5">{emoji}</div>
            }
          </div>

          {/* Info */}
          <div>
            <div className="flex items-start justify-between gap-4 mb-8">
              <h1 className={`font-black text-3xl sm:text-4xl leading-tight tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}
                style={{ fontFamily: "'Syne', sans-serif" }}>
                {name}
              </h1>
              <button
                onClick={() => onFavToggle(country.cca3)}
                className={`
                  shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all
                  ${isFav
                    ? "bg-red-500/15 border-red-500/40 text-red-400"
                    : isDark ? "bg-white/5 border-white/10 text-gray-400 hover:border-red-500/40 hover:text-red-400" : "bg-white border-gray-200 text-gray-500 hover:border-red-400/40 hover:text-red-500"
                  }
                `}
              >
                {isFav ? "♥" : "♡"} {isFav ? "Saved" : "Save"}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-5 mb-8">
              {[
                ["Population", (country.population || 0).toLocaleString()],
                ["Region", country.region || "—"],
                ["Capital", country.capital?.join(", ") || "—"],
                ["Subregion", country.subregion || "—"],
                ["Languages", langs],
                ["Currency", currencies],
              ].map(([label, value]) => (
                <div key={label}>
                  <div className={`text-[10px] uppercase tracking-widest mb-1 font-semibold ${isDark ? "text-gray-600" : "text-gray-400"}`}>{label}</div>
                  <div className={`text-sm font-medium ${isDark ? "text-gray-200" : "text-gray-800"}`}>{value}</div>
                </div>
              ))}
            </div>

            {/* Borders */}
            <div>
              <div className={`text-[10px] uppercase tracking-widest mb-3 font-semibold ${isDark ? "text-gray-600" : "text-gray-400"}`}>Border Countries</div>
              {borders.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {borders.map(b => {
                    const bc = allCountries.find(c => c.cca3 === b);
                    return (
                      <button
                        key={b}
                        onClick={() => onBorderClick(b)}
                        className={`
                          px-3 py-1.5 rounded-lg border text-xs font-medium transition-all hover:-translate-y-0.5
                          ${isDark
                            ? "bg-white/5 border-white/10 text-gray-300 hover:border-white/20 hover:text-white"
                            : "bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900"
                          }
                        `}
                      >
                        {bc?.name?.common || b}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className={`text-sm ${isDark ? "text-gray-600" : "text-gray-400"}`}>No bordering countries</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── FAVORITES PANEL ────────────────────────────────────────────── */
const FavPanel = ({ open, onClose, favorites, allCountries, onOpen, onRemove, isDark }) => (
  <>
    {open && <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={onClose} />}
    <div className={`
      fixed right-0 top-0 bottom-0 w-80 z-50 overflow-y-auto
      border-l transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
      ${open ? "translate-x-0" : "translate-x-full"}
      ${isDark ? "bg-[#111] border-white/8" : "bg-white border-gray-200"}
    `}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className={`font-bold text-lg ${isDark ? "text-white" : "text-gray-900"}`} style={{ fontFamily: "'Syne', sans-serif" }}>
            ♥ Saved Countries
          </h2>
          <button onClick={onClose} className={`w-8 h-8 rounded-full flex items-center justify-center border text-sm transition-all ${isDark ? "bg-white/5 border-white/10 text-gray-400 hover:text-white" : "bg-gray-100 border-gray-200 text-gray-500 hover:text-gray-900"}`}>✕</button>
        </div>
        {favorites.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-4xl mb-3 opacity-30">🌍</div>
            <p className={`text-sm ${isDark ? "text-gray-600" : "text-gray-400"}`}>No saved countries yet.<br />Tap the heart on any card!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {favorites.map(id => {
              const c = allCountries.find(x => x.cca3 === id);
              if (!c) return null;
              return (
                <div key={id}
                  onClick={() => { onOpen(id); onClose(); }}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all group ${isDark ? "bg-white/3 border-white/8 hover:border-white/15" : "bg-gray-50 border-gray-100 hover:border-gray-200"}`}
                >
                  {c.flags?.png && <img src={c.flags.png} alt="" className="w-12 h-8 object-cover rounded" onError={(e) => e.target.style.display = "none"} />}
                  <span className={`flex-1 text-sm font-medium truncate ${isDark ? "text-gray-300" : "text-gray-700"}`}>{c.name?.common}</span>
                  <button onClick={(e) => { e.stopPropagation(); onRemove(id); }} className={`text-xs opacity-0 group-hover:opacity-100 transition-opacity ${isDark ? "text-gray-600 hover:text-red-400" : "text-gray-400 hover:text-red-500"}`}>✕</button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  </>
);

/* ─── DROPDOWN ───────────────────────────────────────────────────── */
const Dropdown = ({ label, options, value, onChange, isDark }) => {
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState({});
  const btnRef = useRef(null);
  const menuRef = useRef(null);

  // Calculate menu position from button's viewport coords
  const calcPosition = () => {
    if (!btnRef.current) return;
    const r = btnRef.current.getBoundingClientRect();
    setMenuStyle({
      position: "fixed",
      top: r.bottom + 8,
      left: r.left,
      minWidth: r.width,
      zIndex: 99999,
    });
  };

  const handleOpen = () => {
    calcPosition();
    setOpen(o => !o);
  };

  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (!btnRef.current?.contains(e.target) && !menuRef.current?.contains(e.target))
        setOpen(false);
    };
    const reposition = () => calcPosition();
    document.addEventListener("mousedown", close);
    window.addEventListener("scroll", reposition, true);
    window.addEventListener("resize", reposition);
    return () => {
      document.removeEventListener("mousedown", close);
      window.removeEventListener("scroll", reposition, true);
      window.removeEventListener("resize", reposition);
    };
  }, [open]);

  const selected = options.find(o => o.value === value);

  const menu = open ? ReactDOM.createPortal(
    <div
      ref={menuRef}
      style={menuStyle}
      className={`
        rounded-xl border shadow-2xl overflow-hidden
        transition-all duration-200 origin-top
        ${isDark ? "bg-[#1a1a1a] border-white/10" : "bg-white border-gray-200"}
      `}
    >
      {options.map(opt => (
        <button
          key={opt.value}
          onClick={() => { onChange(opt.value); setOpen(false); }}
          className={`
            w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-left transition-all
            ${opt.value === value
              ? isDark ? "bg-white/8 text-white font-semibold" : "bg-gray-100 text-gray-900 font-semibold"
              : isDark ? "text-gray-400 hover:bg-white/5 hover:text-gray-200" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }
          `}
        >
          {opt.dot && <span className="w-2 h-2 rounded-full shrink-0" style={{ background: opt.dot }} />}
          {opt.label}
        </button>
      ))}
    </div>,
    document.body
  ) : null;

  return (
    <div className="relative">
      <button
        ref={btnRef}
        onClick={handleOpen}
        className={`
          flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border text-sm min-w-[160px] transition-all
          ${isDark
            ? `bg-[#141414] border-white/8 text-gray-300 ${open ? "border-white/20 text-white" : "hover:border-white/15"}`
            : `bg-white border-gray-200 text-gray-600 ${open ? "border-gray-400 text-gray-900" : "hover:border-gray-300"}`
          }
        `}
      >
        <span className="flex items-center gap-2">
          {selected?.dot && <span className="w-2 h-2 rounded-full" style={{ background: selected.dot }} />}
          {selected?.label || label}
        </span>
        <span className={`text-xs transition-transform duration-200 ${open ? "rotate-180" : ""}`}>▼</span>
      </button>
      {menu}
    </div>
  );
};

/* ─── MAIN APP ───────────────────────────────────────────────────── */
export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try { return localStorage.getItem("atlas_theme") !== "light"; } catch { return true; }
  });
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [region, setRegion] = useState("");
  const [sort, setSort] = useState("default");
  const [isGrid, setIsGrid] = useState(true);
  const [page, setPage] = useState(1);
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("atlas_favs") || "[]"); } catch { return []; }
  });
  const [detailId, setDetailId] = useState(null);
  const [favOpen, setFavOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const PAGE_SIZE = 24;
  const searchTimer = useRef(null);

  // Theme persist
  useEffect(() => {
    try { localStorage.setItem("atlas_theme", isDark ? "dark" : "light"); } catch {}
    document.documentElement.style.setProperty("color-scheme", isDark ? "dark" : "light");
  }, [isDark]);

  // Favorites persist
  useEffect(() => {
    try { localStorage.setItem("atlas_favs", JSON.stringify(favorites)); } catch {}
  }, [favorites]);

  // Debounced search
  useEffect(() => {
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => setDebouncedSearch(search), 220);
    return () => clearTimeout(searchTimer.current);
  }, [search]);

  // Reset page on filter change
  useEffect(() => { setPage(1); }, [debouncedSearch, region, sort]);

  // ESC key
  useEffect(() => {
    const fn = (e) => { if (e.key === "Escape") { setDetailId(null); setFavOpen(false); } };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  const allCountries = useMemo(() => [...COUNTRIES_DATA].sort((a, b) => a.name?.common?.localeCompare(b.name?.common)), []);

  const filtered = useMemo(() => {
    let r = [...allCountries];
    if (region) r = r.filter(c => c.region === region);
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      r = r.filter(c => c.name?.common?.toLowerCase().includes(q));
    }
    if (sort === "name-asc") r.sort((a, b) => a.name?.common?.localeCompare(b.name?.common));
    else if (sort === "name-desc") r.sort((a, b) => b.name?.common?.localeCompare(a.name?.common));
    else if (sort === "pop-desc") r.sort((a, b) => b.population - a.population);
    else if (sort === "pop-asc") r.sort((a, b) => a.population - b.population);
    return r;
  }, [allCountries, region, debouncedSearch, sort]);

  const sliced = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = sliced.length < filtered.length;
  const totalPop = filtered.reduce((s, c) => s + (c.population || 0), 0);
  const detailCountry = detailId ? allCountries.find(c => c.cca3 === detailId) : null;

  const toggleFav = useCallback((id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  }, []);

  const handleLoadMore = () => {
    setLoading(true);
    setTimeout(() => { setPage(p => p + 1); setLoading(false); }, 400);
  };

  const regionOptions = [
    { value: "", label: "All Regions", dot: "#666" },
    { value: "Africa", label: "Africa", dot: "#f0c060" },
    { value: "Americas", label: "Americas", dot: "#f88282" },
    { value: "Asia", label: "Asia", dot: "#4ecca3" },
    { value: "Europe", label: "Europe", dot: "#b0b0d0" },
    { value: "Oceania", label: "Oceania", dot: "#60bef0" },
    { value: "Antarctic", label: "Antarctic", dot: "#b4c8ff" },
  ];

  const sortOptions = [
    { value: "default",   label: "Default" },
    { value: "name-asc",  label: "Name A → Z" },
    { value: "name-desc", label: "Name Z → A" },
    { value: "pop-desc",  label: "Population ↓" },
    { value: "pop-asc",   label: "Population ↑" },
  ];

  const bg = isDark ? "bg-[#0a0a0a]" : "bg-[#f5f5f5]";
  const cardBg = isDark ? "bg-[#141414]" : "bg-white";
  const border = isDark ? "border-white/8" : "border-gray-200";
  const textPrimary = isDark ? "text-white" : "text-gray-900";
  const textSecondary = isDark ? "text-gray-500" : "text-gray-500";

  return (
    <div className={`min-h-screen ${bg} transition-colors duration-300`} style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
        @keyframes fadeIn { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:none } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px) } to { opacity:1; transform:none } }
        .card-anim { animation: fadeUp 0.4s ease both; }
        ::selection { background: ${isDark ? "#fff" : "#000"}; color: ${isDark ? "#000" : "#fff"}; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #444; border-radius: 99px; }
      `}</style>

      {/* ── HEADER ── */}
      <header className={`
        sticky top-0 z-30 h-16 flex items-center justify-between
        px-4 sm:px-8 lg:px-14
        border-b ${border}
        backdrop-blur-xl
        ${isDark ? "bg-[#0a0a0a]/80" : "bg-[#f5f5f5]/85"}
        transition-colors duration-300
      `}>
        <div
          onClick={() => setDetailId(null)}
          className={`font-black text-xl tracking-tight cursor-pointer ${textPrimary}`}
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Atlas<span className={textSecondary}>.</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setFavOpen(true)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all hover:scale-105 ${isDark ? "bg-white/5 border-white/10 text-gray-400 hover:border-white/20 hover:text-gray-200" : "bg-white border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700"}`}
          >
            <span className={favorites.length > 0 ? "text-red-400" : ""}>♥</span>
            {favorites.length} Saved
          </button>
          {/* Theme toggle */}
          <button
            onClick={() => setIsDark(d => !d)}
            className={`w-12 h-6 rounded-full relative border transition-all duration-300 ${isDark ? "bg-white/10 border-white/15" : "bg-black/10 border-black/15"}`}
          >
            <span className={`absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300 flex items-center justify-center text-[10px]
              ${isDark ? "left-0.5 bg-white/80" : "left-6 bg-black/70 text-white"}`}>
              {isDark ? "🌙" : "☀"}
            </span>
          </button>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative px-4 sm:px-8 lg:px-14 pt-14 pb-10 text-center overflow-hidden">
        <div className={`inline-flex items-center gap-2 text-[11px] uppercase tracking-widest font-semibold px-3.5 py-1.5 rounded-full border mb-5 ${isDark ? "bg-white/5 border-white/10 text-gray-500" : "bg-black/5 border-black/10 text-gray-500"}`}
          style={{ animation: "fadeUp 0.5s ease both" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Explore 193+ Countries
        </div>
        <h1 className={`text-4xl sm:text-6xl font-black tracking-tight leading-[1.05] mb-4 ${textPrimary}`}
          style={{ fontFamily: "'Syne', sans-serif", animation: "fadeUp 0.5s 0.1s ease both", opacity: 0, animationFillMode: "forwards" }}>
          Where in the<br />
          <span className={textSecondary}>World Are You?</span>
        </h1>
        <p className={`text-base sm:text-lg max-w-md mx-auto font-light leading-relaxed ${textSecondary}`}
          style={{ animation: "fadeUp 0.5s 0.2s ease both", opacity: 0, animationFillMode: "forwards" }}>
          Discover capitals, populations, languages and more — your beautiful world atlas.
        </p>
      </section>

      {/* ── CONTROLS ── */}
      <div className="px-4 sm:px-8 lg:px-14 pb-6" style={{ animation: "fadeUp 0.5s 0.3s ease both", opacity: 0, animationFillMode: "forwards" }}>
        <div className="flex flex-wrap gap-3 items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <span className={`absolute left-3.5 top-1/2 -translate-y-1/2 text-sm ${textSecondary}`}>⌕</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search any country…"
              className={`
                w-full pl-9 pr-8 py-2.5 rounded-xl border text-sm outline-none transition-all
                ${isDark
                  ? "bg-[#141414] border-white/8 text-gray-200 placeholder-gray-600 focus:border-white/20"
                  : "bg-white border-gray-200 text-gray-800 placeholder-gray-400 focus:border-gray-400"
                }
              `}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            />
            {search && (
              <button onClick={() => setSearch("")} className={`absolute right-3 top-1/2 -translate-y-1/2 text-xs ${textSecondary} hover:text-white transition-colors`}>✕</button>
            )}
          </div>

          {/* Dropdowns + view */}
          <div className="flex flex-wrap gap-2.5 items-center">
            <Dropdown label="Filter by region" options={regionOptions} value={region} onChange={setRegion} isDark={isDark} />
            <Dropdown label="Sort: Default" options={sortOptions} value={sort} onChange={setSort} isDark={isDark} />
            <button
              onClick={() => setIsGrid(g => !g)}
              className={`px-3.5 py-2.5 rounded-xl border text-sm transition-all ${
                !isGrid
                  ? isDark ? "bg-white/8 border-white/20 text-white" : "bg-gray-100 border-gray-300 text-gray-900"
                  : isDark ? "bg-[#141414] border-white/8 text-gray-400 hover:border-white/15" : "bg-white border-gray-200 text-gray-500 hover:border-gray-300"
              }`}
            >
              {isGrid ? "⊞ Grid" : "☰ List"}
            </button>
          </div>
        </div>
      </div>

      {/* ── STATS ── */}
      <div className="px-4 sm:px-8 lg:px-14 pb-6 flex flex-wrap gap-3" style={{ animation: "fadeUp 0.5s 0.35s ease both", opacity: 0, animationFillMode: "forwards" }}>
        {[
          ["Showing", `${filtered.length.toLocaleString()} countries`],
          ["Total population", formatPop(totalPop)],
        ].map(([label, val]) => (
          <div key={label} className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs ${isDark ? "bg-white/3 border-white/8 text-gray-500" : "bg-white border-gray-200 text-gray-500"}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-gray-500" />
            {label} <strong className={isDark ? "text-gray-300" : "text-gray-700"}>{val}</strong>
          </div>
        ))}
      </div>

      {/* ── GRID ── */}
      <main className="px-4 sm:px-8 lg:px-14 pb-20">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-5xl mb-4 opacity-30">🌐</div>
            <h3 className={`text-xl font-bold mb-2 ${textPrimary}`} style={{ fontFamily: "'Syne', sans-serif" }}>No countries found</h3>
            <p className={textSecondary}>Try a different search term or region filter</p>
          </div>
        ) : (
          <>
            <div className={
              isGrid
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
                : "flex flex-col gap-3"
            }>
              {sliced.map((c, i) => (
                isGrid ? (
                  <div key={c.cca3} className="card-anim" style={{ animationDelay: `${Math.min(i % PAGE_SIZE * 0.04, 0.5)}s` }}>
                    <CountryCard
                      country={c}
                      isFav={favorites.includes(c.cca3)}
                      onFavToggle={toggleFav}
                      onOpen={setDetailId}
                      searchQuery={debouncedSearch}
                      isDark={isDark}
                    />
                  </div>
                ) : (
                  <div
                    key={c.cca3}
                    onClick={() => setDetailId(c.cca3)}
                    className={`
                      flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all
                      card-anim hover:-translate-y-0.5
                      ${isDark ? "bg-[#141414] border-white/5 hover:border-white/15" : "bg-white border-gray-100 hover:border-gray-200"}
                    `}
                    style={{ animationDelay: `${Math.min(i % PAGE_SIZE * 0.02, 0.4)}s` }}
                  >
                    <div className="w-24 h-16 shrink-0 rounded-xl overflow-hidden bg-white/5">
                      {c.flags?.png
                        ? <img src={c.flags.png} alt="" className="w-full h-full object-cover" onError={e => e.target.style.display = "none"} />
                        : <div className="w-full h-full flex items-center justify-center text-2xl">{c.flag}</div>
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-bold text-sm mb-1 ${textPrimary}`} style={{ fontFamily: "'Syne', sans-serif" }}>{c.name?.common}</h3>
                      <div className="flex flex-wrap gap-x-6 gap-y-0.5">
                        <span className={`text-xs ${textSecondary}`}>Pop: <strong className={isDark ? "text-gray-400" : "text-gray-600"}>{formatPop(c.population)}</strong></span>
                        <span className={`text-xs ${textSecondary}`}>Capital: <strong className={isDark ? "text-gray-400" : "text-gray-600"}>{c.capital?.[0] || "—"}</strong></span>
                        <span className={`text-xs ${textSecondary}`}>Region: <strong className={isDark ? "text-gray-400" : "text-gray-600"}>{c.region}</strong></span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className={`text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full border ${getRegionStyle(c.region).bg} ${getRegionStyle(c.region).text} ${getRegionStyle(c.region).border}`}>{c.region}</span>
                      <button onClick={(e) => { e.stopPropagation(); toggleFav(c.cca3); }} className={`text-sm ${favorites.includes(c.cca3) ? "text-red-400" : textSecondary} hover:text-red-400 transition-colors`}>{favorites.includes(c.cca3) ? "♥" : "♡"}</button>
                    </div>
                  </div>
                )
              ))}
            </div>

            {/* Load More */}
            {hasMore && (
              <div className="text-center mt-10">
                <button
                  onClick={handleLoadMore}
                  disabled={loading}
                  className={`
                    inline-flex items-center gap-3 px-8 py-3.5 rounded-full font-semibold text-sm
                    transition-all hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0
                    ${isDark ? "bg-white text-black hover:bg-gray-100" : "bg-gray-900 text-white hover:bg-gray-800"}
                    ${loading ? "opacity-60 pointer-events-none" : ""}
                  `}
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  ) : null}
                  {loading ? "Loading…" : `Load More (${filtered.length - sliced.length} remaining)`}
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* ── FOOTER ── */}
      <footer className={`text-center py-8 border-t ${border} text-xs ${textSecondary}`}>
        Built with ♥ · Data from{" "}
        <a href="https://restcountries.com" target="_blank" rel="noreferrer" className={`${isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"} transition-colors`}>
          REST Countries API
        </a>
      </footer>

      {/* ── DETAIL PAGE ── */}
      {detailCountry && (
        <DetailPage
          country={detailCountry}
          allCountries={allCountries}
          onClose={() => setDetailId(null)}
          favorites={favorites}
          onFavToggle={toggleFav}
          onBorderClick={(cca3) => setDetailId(cca3)}
          isDark={isDark}
        />
      )}

      {/* ── FAV PANEL ── */}
      <FavPanel
        open={favOpen}
        onClose={() => setFavOpen(false)}
        favorites={favorites}
        allCountries={allCountries}
        onOpen={(id) => { setDetailId(id); setFavOpen(false); }}
        onRemove={toggleFav}
        isDark={isDark}
      />
    </div>
  );
}
