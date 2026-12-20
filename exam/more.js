/* ===== Тренажёр v2: математика, Millwright, правила к каждой задаче ===== */
{
/* ---------- новые темы ---------- */
Object.assign(TOPICS,{
  ma_num:"Числа и порядок действий", ma_frac:"Дроби, футы и дюймы", ma_pct:"Десятичные и проценты",
  ma_ratio:"Пропорции, ставки, оплата", ma_alg:"Уравнения и формулы", ma_geo:"Периметр, площадь, объём", ma_tri:"Треугольники и углы",
  mw_drive:"Шестерни, ремни, цепи", mw_meas:"Измерения и допуски", mw_fast:"Резьба, крепёж, момент",
  mw_fluid:"Гидравлика, пневматика, насосы", mw_bear:"Подшипники и выравнивание", mw_rig:"Такелаж и безопасность"
});
window.SECT = {
  sci:{n:"Science",k:["units","matter","elec","circ","mag","safe","mech","work","heat","fluid","wave"]},
  math:{n:"Математика",k:["ma_num","ma_frac","ma_pct","ma_ratio","ma_alg","ma_geo","ma_tri"]},
  mill:{n:"Millwright",k:["mw_drive","mw_meas","mw_fast","mw_fluid","mw_bear","mw_rig"]}
};
const RULE_SECT = {
  sci:["ohm","power","energy","prefix","wire","charge","series","parallel","combo","meters","magnet","induct","transf","ac","cells","safety","massw","newton","motion","momentum","friction","work","energyM","pmech","lever","ladder","simple","struct","temp","sheat","htrans","expand","states","gas","chem","pressure","density","flow","wave","light","conv"],
  math:["m_order","m_exp","m_stat","m_frac","m_inch","m_dec","m_pct","m_ratio","m_rate","m_alg","m_formula","g_perim","g_area","g_vol","g_pyth","g_angle"],
  mill:["gears","mw_belt","mw_meas","mw_thread","torque","mw_hyd","mw_bear","mw_align","mw_rig","mw_safe"]
};

/* ---------- правило для старых задач (по ключевым словам) ---------- */
window.ruleFor = function(t,q,f){
  q=(q||"").toLowerCase(); f=(f||"");
  const has=(...w)=>w.some(x=>q.includes(x));
  switch(t){
  case "elec":
    if(has("2 ma","kω")||f.includes("10⁻³")) return "prefix";
    if(has("length of a wire","gauge","conductor","temperature of a metal")) return "wire";
    if(f.includes("kWh")||f.includes("E = P")||f.includes("Δ")||has("kwh","joule","energy","cost","meter read")) return "energy";
    if(f.includes("P =")||f.includes("P /")||f.includes("V² / P")||has("power","watt")) return "power";
    if(f.includes("I = V")||f.includes("V = I")||f.includes("R = V / I")||has("slope")) return "ohm";
    return "charge";
  case "circ":
    if(f.includes("I = E")||has("unit of electrical resistance")) return "ohm";
    if(has("ammeter","voltmeter","ohmmeter","switch","short circuit","fuse")) return "meters";
    if(has("batteries")) return "cells";
    if(has("in series with","(6 ω ∥","∥")) return "combo";
    if(has("parallel","house","branch")) return "parallel";
    if(has("series","cells","resistor")) return "series";
    return "series";
  case "mag":
    if(has("transformer","power lost","distribution")) return "transf";
    if(has("peak","period","in an ac circuit")) return "ac";
    if(has("battery","cell","thermocouple","photovoltaic")) return "cells";
    if(has("induced","motor","commutator","current is induced")) return "induct";
    return "magnet";
  case "safe": return "safety";
  case "mech":
    if(has("mass of","weight of","moon")) return "massw";
    if(has("momentum","couples","rifle","collides")) return "momentum";
    if(has("km/h","vector","displacement","walks","0 to 30")) return "motion";
    if(has("friction")&&!has("cart is pushed")) return "friction";
    return "newton";
  case "work":
    if(has("ladder")) return "ladder";
    if(has("gear","pulley")) return "gears";
    if(has("lever","fulcrum","seesaw","pry bar","wheelbarrow")) return "lever";
    if(has("rigid","guy wire")) return "struct";
    if(has("efficien","efficient")) return "pmech";
    if(has("kinetic","potential","falls","hydroelectric","ability to do work","unit is used to measure energy")) return "energyM";
    if(has("winch","hp","power")) return "pmech";
    if(has("coasting")) return "friction";
    return "work";
  case "heat":
    if(has("kelvin","°f","convert","best described")) return "temp";
    if(has("sag","bimetallic","expan")) return "expand";
    if(has("conduction","convection","radiation","insulat","spoon","empty space","baseboard","rope")) return has("rope")?"friction":"htrans";
    return "sheat";
  case "fluid":
    if(has("viscosity","bernoulli","streamlin")) return "flow";
    if(has("density","float","buoyant","hydrometer")) return "density";
    return "pressure";
  case "wave":
    if(has("mirror","reflection","refraction","fibre","speed of light in water","(n =","translucent","frosted")) return "light";
    return "wave";
  case "units":
    if(has("volume of a cube","box measures")) return "g_vol";
    if(has("density")) return "density";
    if(has("°f")) return "temp";
    if(has("work every second","ft·lb of work")) return "work";
    if(has("horsepower")) return "pmech";
    return "conv";
  case "matter":
    if(has("ice floats")) return "density";
    if(has("heated by the same")) return "expand";
    if(has("is called","changing into")) return "states";
    if(has("gas","compress","liquids")) return "gas";
    if(has("compound","molecule","smallest particle","dissolved")) return "chem";
    return "states";
  }
  return null;
};

/* ---------- перевод типичных вариантов ответа ---------- */
window.OPT_RU = {
 "doubles":"удваивается","halves":"уменьшается вдвое","quadruples":"увеличивается в 4 раза","stays the same":"не меняется","the same":"одинаково",
 "increase":"увеличится","decrease":"уменьшится","increases":"увеличивается","decreases":"уменьшается","become zero":"станет нулём","becomes zero":"становится нулём",
 "in series":"последовательно","in parallel":"параллельно","current":"ток","voltage":"напряжение","resistance":"сопротивление","power":"мощность","energy":"энергия",
 "attract":"притягиваются","repel":"отталкиваются","cancel each other":"гасят друг друга","have no effect":"никак не действуют",
 "first law":"первый закон","second law":"второй закон","third law":"третий закон","law of gravitation":"закон тяготения","law of inertia":"закон инерции",
 "conduction":"теплопроводность","convection":"конвекция","radiation":"излучение","insulation":"изоляция","expansion":"расширение","evaporation":"испарение","condensation":"конденсация","melting":"плавление","freezing":"замерзание",
 "solid":"твёрдое","liquid":"жидкость","gas":"газ","plasma":"плазма","mixture":"смесь","compound":"соединение","atom":"атом","molecule":"молекула","element":"элемент","cell":"клетка/элемент","solution":"раствор",
 "proton":"протон","neutron":"нейтрон","electron":"электрон","nucleus":"ядро","glass":"стекло","silver":"серебро","rubber":"резина","dry wood":"сухое дерево","copper":"медь","aluminum":"алюминий","iron":"железо","plastic":"пластик",
 "friction":"трение","gravity":"гравитация","inertia":"инерция","momentum":"импульс","magnetism":"магнетизм","force":"сила","pressure":"давление",
 "fuse":"предохранитель","circuit breaker":"автомат","switch":"выключатель","transformer":"трансформатор",
 "tension":"растяжение","compression":"сжатие","torsion":"кручение","shear":"срез","square":"квадрат","circle":"круг","triangle":"треугольник","rectangle":"прямоугольник",
 "first":"первого","second":"второго","third":"третьего","not a lever":"не рычаг","load":"нагрузка","effort":"усилие","fulcrum":"точка опоры","axle":"ось",
 "lower":"ниже","higher":"выше","quieter only":"только тише","zero":"ноль","transparent":"прозрачный","translucent":"полупрозрачный","opaque":"непрозрачный","reflective":"отражающий",
 "amplitude":"амплитуду","frequency":"частоту","speed":"скорость","polarization":"поляризацию","diffraction":"дифракция","total internal reflection":"полное внутреннее отражение","dispersion":"дисперсия","interference":"интерференция","reflection":"отражение",
 "transverse wave":"поперечная волна","longitudinal wave":"продольная волна","electromagnetic wave":"электромагнитная волна","stream of particles":"поток частиц",
 "radio waves":"радиоволны","infrared":"инфракрасное","ultraviolet":"ультрафиолет","microwaves":"микроволны",
 "watt":"ватт","kilowatt-hour":"киловатт-час","volt":"вольт","ampere":"ампер","ohm":"ом","newton":"ньютон","joule":"джоуль","pascal":"паскаль",
 "energy":"энергия","charge":"заряд","rate of energy transfer":"скорость передачи энергии","heavier than water":"тяжелее воды","less dense than water":"менее плотный, чем вода","colder than water":"холоднее воды","a gas":"газ",
 "thermostat":"термостат","battery":"батарея","dangerous":"опасно","acceptable":"допустимо","more efficient":"эффективнее","required by code":"требуется нормами",
 "fewer turns of wire":"меньше витков","less current":"меньше ток","adding an iron core":"добавить железный сердечник","using a copper core":"медный сердечник",
 "slip ring":"контактное кольцо","commutator":"коллектор","brush":"щётка","field magnet":"магнит возбуждения",
 "lift":"подъёмная сила","drag":"сопротивление","weight":"вес","internal pressure":"внутреннее давление","air":"воздух","water":"вода","steam":"пар","nitrogen gas":"азот",
 "sand on the surface":"песок на поверхности","ball bearings":"шарикоподшипники","rough surfaces":"шероховатые поверхности","more weight":"больше веса",
 "speed":"скорость","mass":"масса","displacement":"перемещение","time":"время","get brighter":"станут ярче","get dimmer":"станут тусклее","go out":"погаснут","are unaffected":"не изменятся","stay the same":"не изменятся","flicker":"мигать",
 "dimmer":"тусклее","brighter":"ярче","off":"не горят","in series-parallel only":"только смешанно","to DC":"к постоянному току",
 "with the power on":"при включённом питании","with the power off":"при отключённом питании","only on AC circuits":"только в цепях AC","using a clamp meter":"токоизмерительными клещами",
 "very low current":"очень маленький ток","very high current":"очень большой ток","no current":"тока нет","higher resistance":"большее сопротивление",
 "very low resistance":"очень маленькое сопротивление","very high resistance":"очень большое сопротивление","zero resistance":"нулевое сопротивление",
 "in parallel with the load":"параллельно нагрузке","in series with the load":"последовательно с нагрузкой","across the source":"параллельно источнику","with power off":"при отключённом питании",
 "voltage alone":"только напряжение","current through the body":"ток через тело","skin resistance is higher":"сопротивление кожи выше","skin resistance is lower":"сопротивление кожи ниже","the voltage rises":"напряжение растёт","current decreases":"ток уменьшается",
 "weight":"вес","floats":"плавает","sinks":"тонет","from − to +":"от − к +","from + to −":"от + к −","both ways at once":"в обе стороны сразу","only in AC circuits":"только в цепях AC",
 "light into electricity":"свет в электричество","heat into electricity":"тепло в электричество","motion into electricity":"движение в электричество","electricity into heat":"электричество в тепло","heat into light":"тепло в свет","electricity into light":"электричество в свет",
 "mechanical to electrical energy":"механическую энергию в электрическую","electrical to mechanical energy":"электрическую в механическую","heat to electrical energy":"тепло в электрическую","chemical to electrical energy":"химическую в электрическую",
 "electric":"электрическое","magnetic":"магнитное","gravitational":"гравитационное","all fields":"все поля","all of them":"все",
 "move steadily in one direction":"движутся в одну сторону","vibrate back and forth":"колеблются туда-обратно","stop moving":"останавливаются","travel at the speed of light":"летят со скоростью света",
 "the temperature of an object":"температура тела","energy transferred because of a temperature difference":"энергия, передаваемая из-за разницы температур","the average speed of particles":"средняя скорость частиц","a type of substance":"вид вещества",
 "more current flows":"течёт больший ток","thermal expansion":"тепловое расширение","thermal contraction":"тепловое сжатие",
 "low density":"малая плотность","high specific heat capacity":"большая удельная теплоёмкость","low boiling point":"низкая точка кипения","high conductivity":"высокая проводимость",
 "still air":"неподвижный воздух","metal particles":"частицы металла","light":"свет",
 "the density of a liquid":"плотность жидкости","humidity":"влажность","flow rate":"расход","the mass of water":"масса воды","its temperature":"её температура","the type of substance":"вид вещества","the colour of the label on the container":"цвет этикетки",
 "power":"мощность","energy":"энергия","fuse":"предохранитель","bathroom sinks":"раковины в ванной","bedroom closets":"шкафы в спальне","attic lights only":"только свет на чердаке","the electrical panel only":"только электрощит",
 "trust the breaker label":"доверять надписи на автомате","test it with a meter verified on a known live source":"проверить прибором, проверенным на заведомо рабочем источнике","wait 5 minutes":"подождать 5 минут","ask a co-worker":"спросить коллегу",
 "a CSA label":"маркировка CSA","frayed or cracked insulation":"потёртая или треснутая изоляция","a three-prong plug":"вилка с тремя штырями","a double-insulated symbol":"значок двойной изоляции",
 "120 V outlet":"розетка 120 V","240 V dryer outlet":"розетка сушилки 240 V","small dry-cell battery":"маленькая батарейка","car alternator":"автомобильный генератор",
 "contracts":"сжимается","expands":"расширяется","freezes":"замерзает","loses mass":"теряет массу","starting to boil":"начинает кипеть","at room temperature":"комнатной температуры",
 "1 hydrogen and 2 oxygen atoms":"1 атом водорода и 2 кислорода","2 hydrogen and 1 oxygen atom":"2 атома водорода и 1 кислорода","2 hydrogen and 2 oxygen atoms":"2 атома водорода и 2 кислорода","only hydrogen":"только водород",
 "liquids are easily compressed":"жидкости легко сжимаются","liquids cannot be easily compressed":"жидкости трудно сжать","liquids have no volume":"у жидкостей нет объёма","liquids have a fixed shape":"у жидкостей постоянная форма",
 "more":"больше","less":"меньше","the same amount":"столько же","not at all":"совсем не","mixture (solution)":"смесь (раствор)",
 "lower":"ниже","higher":"выше","less than its own weight":"меньше его веса","equal to its own weight":"равен его весу","twice its weight":"вдвое больше его веса",
 "two identical metals in air":"два одинаковых металла в воздухе","two different metals in an electrolyte":"два разных металла в электролите","a magnet and a coil":"магнит и катушка","one metal in water":"один металл в воде",
 "alkaline AA":"щелочная AA","zinc-carbon":"угольно-цинковая","lithium-ion":"литий-ионная",
 "a magnet rests inside it":"магнит лежит внутри неподвижно","a magnet moves into or out of it":"магнит входит в неё или выходит","the coil is made of iron":"катушка из железа","a DC current flows nearby":"рядом течёт постоянный ток",
 "AC is completely safe":"AC полностью безопасен","AC voltage is easily changed with transformers":"напряжение AC легко менять трансформатором","AC electrons move faster":"электроны в AC быстрее","AC has no losses":"у AC нет потерь",
 "DC voltage is too low":"напряжение DC слишком мало","the magnetic field does not change":"магнитное поле не меняется","DC has no current":"у DC нет тока","iron cores block DC":"железо блокирует DC",
 "from S to N":"от S к N","from N to S":"от N к S","in circles around the middle":"кругами вокруг середины","nowhere":"никуда",
 "moving the magnet more slowly":"двигать магнит медленнее","using fewer turns":"меньше витков","moving the magnet faster":"двигать магнит быстрее","using a weaker magnet":"более слабый магнит",
 "increases voltage and current":"повышает напряжение и ток","decreases voltage and increases current":"понижает напряжение и повышает ток","increases power":"повышает мощность","works on DC":"работает на DC",
 "current flows through only one path":"ток идёт только по одному пути","current can flow through more than one path":"ток может идти по нескольким путям","there is no switch":"нет выключателя","there is no load":"нет нагрузки",
 "increase voltage":"повысить напряжение","protect the circuit from too much current":"защитить цепь от слишком большого тока","store energy":"запасать энергию","measure resistance":"измерять сопротивление",
 "SPST":"однополюсный выключатель","3-way":"проходной (3-way)","normally closed push button":"нормально замкнутая кнопка","limit switch":"концевой выключатель",
 "chemical → electrical":"химическая → электрическая","potential → kinetic → electrical":"потенциальная → кинетическая → электрическая","electrical → kinetic":"электрическая → кинетическая","heat → light":"тепло → свет",
 "more speed, less torque":"больше скорость, меньше момент","less speed, more torque":"меньше скорость, больше момент","the same speed":"та же скорость","no change in torque":"момент не меняется",
 "straight-line shadows":"прямые тени","light travels in a vacuum":"свет идёт в вакууме",
 "grams per cubic centimetre":"граммы на кубический сантиметр","newtons per metre":"ньютоны на метр","joules per second":"джоули в секунду","metres per second":"метры в секунду",
 "freezing":"замерзает","1 g":"1 г","the same voltage, but last longer":"то же напряжение, но дольше работают","double voltage":"двойное напряжение","half the voltage":"половина напряжения",
 "both":"оба","neither":"ни один"
};

/* ---------- новые задачи ----------
   [тема, вопрос EN, перевод RU, варианты, № верного, решение по шагам (через |), формула, правило, перевод вариантов, углублённо] */
const PI="π = 3.14";
const NEW = [
/* ===== МАТЕМАТИКА ===== */
["ma_num","Calculate: 11 × 6 + 7 × 4","Вычислите: 11 × 6 + 7 × 4",["94","292","73","106"],0,"Сначала умножение (BEDMAS): 11 × 6 = 66 и 7 × 4 = 28.|Потом сложение: 66 + 28 = 94.|292 получается, если считать слева направо — так нельзя.","B → E → D/M → A/S","m_order"],
["ma_num","Calculate: (8 + 4) × 3 − 6 ÷ 2","Вычислите: (8 + 4) × 3 − 6 ÷ 2",["33","15","30","18"],0,"Скобки: 8 + 4 = 12.|Умножение и деление: 12 × 3 = 36, 6 ÷ 2 = 3.|Вычитание: 36 − 3 = 33.","B → E → D/M → A/S","m_order"],
["ma_num","Calculate: 5² + 3 × 4","Вычислите: 5² + 3 × 4",["37","112","22","64"],0,"Степень: 5² = 25.|Умножение: 3 × 4 = 12.|Сложение: 25 + 12 = 37.","B → E → D/M → A/S","m_order"],
["ma_num","Calculate: −7 + 12 − (−3)","Вычислите: −7 + 12 − (−3)",["8","2","−2","22"],0,"−7 + 12 = 5.|Минус минус = плюс: 5 − (−3) = 5 + 3 = 8.","−(−a) = +a","m_order"],
["ma_num","Calculate: (−4) × (−6) ÷ 3","Вычислите: (−4) × (−6) ÷ 3",["8","−8","24","−24"],0,"(−4) × (−6) = +24 (минус на минус — плюс).|24 ÷ 3 = 8.","(−) × (−) = (+)","m_order"],
["ma_num","Calculate: √144 + 2³","Вычислите: √144 + 2³",["20","18","30","152"],0,"√144 = 12, потому что 12 × 12 = 144.|2³ = 2 × 2 × 2 = 8.|12 + 8 = 20.","√a² = a; a³ = a × a × a","m_exp"],
["ma_num","Write 4.5 × 10³ in standard form.","Запишите 4.5 × 10³ обычным числом.",["4 500","450","45 000","0.0045"],0,"10³ → сдвигаем точку на 3 знака вправо.|4.5 → 45 → 450 → 4500.","10ⁿ: точка вправо на n знаков","m_exp"],
["ma_num","Write 0.00062 in scientific notation.","Запишите 0.00062 в научной записи.",["6.2 × 10⁻⁴","6.2 × 10⁴","62 × 10⁻⁵","6.2 × 10⁻³"],0,"Двигаем точку вправо, пока не получится число от 1 до 10: 6.2.|Сдвинули на 4 знака вправо → степень −4.|Ответ 6.2 × 10⁻⁴. (62 × 10⁻⁵ равно по значению, но 62 больше 10 — это не научная запись.)","a × 10ⁿ, 1 ≤ a < 10","m_exp"],
["ma_num","A worker's hours for 5 days were 7.5, 10, 6, 12 and 8.5. What is the average number of hours per day?","Часы работника за 5 дней: 7.5, 10, 6, 12 и 8.5. Сколько в среднем часов в день?",["8.8 h","11 h","44 h","8.5 h"],0,"Сумма: 7.5 + 10 + 6 + 12 + 8.5 = 44 h.|Делим на число дней: 44 ÷ 5 = 8.8 h.","Mean = сумма ÷ количество","m_stat"],
["ma_num","Three test scores are 72, 85 and 90. What must the fourth score be for an average of 80?","Три оценки: 72, 85 и 90. Какой должна быть четвёртая, чтобы среднее было 80?",["73","80","82","75"],0,"Нужная сумма четырёх: 80 × 4 = 320.|Уже есть: 72 + 85 + 90 = 247.|Не хватает: 320 − 247 = 73.","Сумма = среднее × количество","m_stat"],
["ma_num","Round 3 456 to the nearest hundred.","Округлите 3 456 до сотен.",["3 500","3 400","3 460","4 000"],0,"Разряд сотен — 4 (3 4 56).|Следующая цифра 5 → округляем вверх.|3 500.","5 и больше — вверх","m_dec"],
["ma_num","Which number is the largest?","Какое число самое большое?",["0.5","0.45","0.405","0.054"],0,"Допишем нули до одинаковой длины: 0.500, 0.450, 0.405, 0.054.|Сравниваем как целые: 500 > 450 > 405 > 54.|Наибольшее — 0.5.","Сравнивайте с одинаковым числом знаков","m_dec",["0.5","0.45","0.405","0.054"]],
["ma_num","What is 2.4 × 0.35?","Сколько будет 2.4 × 0.35?",["0.84","8.4","0.084","2.75"],0,"Умножаем без точек: 24 × 35 = 840.|Знаков после точки всего 1 + 2 = 3.|0.840 = 0.84.","Знаки после точки складываются","m_dec"],
/* дроби, футы, дюймы */
["ma_frac","1 ½ + 2 ¾ =","1 ½ + 2 ¾ =",["4 ¼","3 ¾","4 ½","3 4/6"],0,"Переводим в неправильные дроби: 1 ½ = 3/2 = 6/4; 2 ¾ = 11/4.|Складываем: 6/4 + 11/4 = 17/4.|17 ÷ 4 = 4 и остаток 1 → 4 ¼.","Общий знаменатель, потом числители","m_frac"],
["ma_frac","5 3/8 − 2 3/4 =","5 3/8 − 2 3/4 =",["2 5/8","3 5/8","2 3/8","3 1/8"],0,"Общий знаменатель 8: 2 3/4 = 2 6/8.|5 3/8 = 43/8; 2 6/8 = 22/8.|43/8 − 22/8 = 21/8 = 2 5/8.","Общий знаменатель","m_frac"],
["ma_frac","3/4 × 2/3 =","3/4 × 2/3 =",["1/2","5/7","6/7","9/8"],0,"Числители: 3 × 2 = 6. Знаменатели: 4 × 3 = 12.|6/12 = 1/2.","a/b × c/d = ac/bd","m_frac"],
["ma_frac","2 ½ ÷ ¼ =","2 ½ ÷ ¼ =",["10","5/8","1 ¼","2 ¾"],0,"2 ½ = 5/2.|Делить на 1/4 = умножить на 4/1: 5/2 × 4 = 20/2 = 10.|Проверка: в 2.5 помещается 10 четвертинок.","a/b ÷ c/d = a/b × d/c","m_frac"],
["ma_frac","A 10 ft board is cut into pieces 1 ¼ ft long. How many full pieces can be cut? (Ignore saw cuts.)","Доску 10 ft режут на куски по 1 ¼ ft. Сколько целых кусков? (Пропил не учитывать.)",["8","12","10","7"],0,"1 ¼ = 5/4 ft.|10 ÷ 5/4 = 10 × 4/5 = 8.","Количество = длина ÷ длина куска","m_frac"],
["ma_frac","Add 5' 8\" and 3' 7\".","Сложите 5' 8\" и 3' 7\".",["9' 3\"","8' 15\"","9' 5\"","8' 11\""],0,"Футы: 5 + 3 = 8'. Дюймы: 8 + 7 = 15\".|15\" больше 12 → 15 − 12 = 3\" и +1 фут.|Ответ 9' 3\". (8' 15\" — то же самое, но так не записывают.)","1 ft = 12 in","m_inch"],
["ma_frac","A pipe is 12' 6\" long. A piece 4' 9\" long is cut off. What length remains? (Ignore the cut.)","Труба 12' 6\". Отрезали 4' 9\". Сколько осталось?",["7' 9\"","8' 3\"","7' 3\"","8' 9\""],0,"Переведём всё в дюймы: 12' 6\" = 150\"; 4' 9\" = 57\".|150 − 57 = 93\".|93 ÷ 12 = 7 и остаток 9 → 7' 9\".","1 ft = 12 in","m_inch"],
["ma_frac","Convert 3/8 in to a decimal.","Переведите 3/8 in в десятичную дробь.",["0.375 in","0.325 in","0.83 in","3.8 in"],0,"Делим числитель на знаменатель: 3 ÷ 8 = 0.375.","дробь = числитель ÷ знаменатель","m_inch"],
["ma_frac","What is 0.4375 in to the nearest 1/16 in?","Сколько 0.4375 in в шестнадцатых дюйма?",["7/16","3/8","1/2","5/16"],0,"Умножаем на 16: 0.4375 × 16 = 7.|Значит 7/16 in.","десятичная × 16 = число шестнадцатых","m_inch"],
["ma_frac","Convert 5/16 in to millimetres. (1 in = 25.4 mm)","Переведите 5/16 in в миллиметры.",["7.94 mm","12.7 mm","3.18 mm","81.3 mm"],0,"5/16 = 5 ÷ 16 = 0.3125 in.|0.3125 × 25.4 = 7.94 mm.","mm = in × 25.4","m_inch"],
["ma_frac","Which is longer: 5/8 in or 11/16 in?","Что длиннее: 5/8 in или 11/16 in?",["11/16 in","5/8 in","they are equal","cannot tell"],0,"Общий знаменатель 16: 5/8 = 10/16.|11/16 > 10/16 → 11/16 длиннее.","Приводим к одному знаменателю","m_frac",["11/16 in","5/8 in","они равны","нельзя определить"]],
["ma_frac","How many inches are in 4 ½ ft?","Сколько дюймов в 4 ½ ft?",["54 in","48 in","45 in","52 in"],0,"4 ½ × 12 = 4 × 12 + 6 = 48 + 6 = 54 in.","in = ft × 12","m_inch"],
["ma_frac","Three shelves, each 2' 4\" long, are cut from one board. What total length is used? (Ignore saw cuts.)","Из доски вырезали 3 полки по 2' 4\". Сколько длины ушло?",["7' 0\"","6' 0\"","7' 4\"","6' 8\""],0,"2' 4\" = 28\".|28 × 3 = 84\".|84 ÷ 12 = 7 ft ровно → 7' 0\".","1 ft = 12 in","m_inch"],
["ma_frac","Reduce 18/24 to lowest terms.","Сократите 18/24.",["3/4","2/3","9/12","6/8"],0,"Наибольший общий делитель 18 и 24 — 6.|18 ÷ 6 = 3; 24 ÷ 6 = 4 → 3/4.|9/12 и 6/8 равны по значению, но ещё не сокращены до конца.","Делим на НОД","m_frac"],
/* проценты */
["ma_pct","What is 15% of $240?","Сколько составляет 15% от $240?",["$36","$16","$3.60","$204"],0,"15% = 0.15.|0.15 × 240 = 36.","Часть = целое × %","m_pct"],
["ma_pct","A tool costs the store $80. The store adds a 15% mark-up. What is the selling price?","Инструмент стоит магазину $80. Наценка 15%. Цена продажи?",["$92","$95","$68","$12"],0,"Наценка: 80 × 0.15 = $12.|Цена: 80 + 12 = $92 (или 80 × 1.15).","Цена × (1 + %)","m_pct"],
["ma_pct","A $120 jacket is on sale for 25% off. What is the sale price?","Куртка $120, скидка 25%. Цена со скидкой?",["$90","$95","$30","$150"],0,"Скидка: 120 × 0.25 = $30.|Цена: 120 − 30 = $90 (или 120 × 0.75).","Цена × (1 − %)","m_pct"],
["ma_pct","What is the simple interest on $2 000 at 4% per year for 3 years?","Какие простые проценты на $2 000 под 4% годовых за 3 года?",["$240","$80","$2 240","$24"],0,"I = P × r × t.|2000 × 0.04 × 3 = 240.|$2 240 — это сумма вместе с вкладом, а спросили только проценты.","I = P × r × t","m_pct"],
["ma_pct","18 is what percent of 72?","18 — это сколько процентов от 72?",["25%","4%","40%","18%"],0,"% = часть ÷ целое × 100.|18 ÷ 72 = 0.25 → 25%.","% = часть ÷ целое × 100","m_pct"],
["ma_pct","An item costs $400 plus 5% GST. What is the total?","Товар $400 плюс GST 5%. Итого?",["$420","$405","$380","$600"],0,"Налог: 400 × 0.05 = $20.|Итого: 400 + 20 = $420.","Итого = цена × 1.05","m_pct"],
["ma_pct","Write 0.065 as a percent.","Запишите 0.065 в процентах.",["6.5%","65%","0.65%","0.065%"],0,"Чтобы получить проценты, умножаем на 100: 0.065 × 100 = 6.5%.","% = десятичная × 100","m_pct"],
["ma_pct","A wage increases from $25.00/h to $27.00/h. What is the percent increase?","Ставка выросла с $25.00 до $27.00 в час. На сколько процентов?",["8%","2%","7.4%","12.5%"],0,"Рост: 27 − 25 = $2.|Делим на СТАРУЮ ставку: 2 ÷ 25 = 0.08 → 8%.|7.4% получится, если делить на новую — неверно.","% роста = рост ÷ старое × 100","m_pct"],
["ma_pct","A crew used 45% of a 1 200 m spool of cable. How much cable is left?","Бригада использовала 45% катушки кабеля 1 200 m. Сколько осталось?",["660 m","540 m","1 155 m","45 m"],0,"Осталось 100% − 45% = 55%.|1200 × 0.55 = 660 m.","Остаток = целое × (1 − %)","m_pct"],
/* пропорции, ставки */
["ma_ratio","Divide $600 in the ratio 2 : 4 : 6. What is the largest share?","Разделите $600 в отношении 2 : 4 : 6. Самая большая доля?",["$300","$200","$100","$360"],0,"Всего частей: 2 + 4 + 6 = 12.|Одна часть: 600 ÷ 12 = $50.|Наибольшая: 6 × 50 = $300 (остальные $100 и $200).","Часть = сумма ÷ сумма частей","m_ratio"],
["ma_ratio","1 L of paint covers 9 m². How many litres are needed for 63 m²?","1 L краски покрывает 9 m². Сколько литров на 63 m²?",["7 L","567 L","6 L","9 L"],0,"Литры = площадь ÷ покрытие.|63 ÷ 9 = 7 L.","L = площадь ÷ покрытие","m_ratio"],
["ma_ratio","A drawing uses a scale of 1 : 50. A wall measures 12 cm on the drawing. How long is the real wall?","Масштаб чертежа 1 : 50. Стена на чертеже 12 cm. Реальная длина?",["6 m","60 m","0.24 m","62 m"],0,"Реальная = чертёж × 50: 12 × 50 = 600 cm.|600 cm = 6 m.","Реальное = чертёж × масштаб","m_ratio"],
["ma_ratio","Concrete is mixed 1 : 2 : 3 (cement : sand : gravel). How many bags of sand are in a 30-bag batch?","Бетон 1 : 2 : 3 (цемент : песок : щебень). Сколько мешков песка в замесе из 30 мешков?",["10","5","15","20"],0,"Частей: 1 + 2 + 3 = 6.|Одна часть: 30 ÷ 6 = 5 мешков.|Песок — 2 части: 2 × 5 = 10.","Часть = сумма ÷ сумма частей","m_ratio"],
["ma_ratio","A worker earns $28.50/h. She works 40 regular hours and 6 overtime hours at time and a half. What is her gross pay?","Ставка $28.50/ч. 40 обычных часов и 6 сверхурочных по полуторной ставке. Сколько до вычетов?",["$1 396.50","$1 311.00","$1 966.50","$1 482.00"],0,"Обычные: 40 × 28.50 = $1 140.|Сверхурочная ставка: 28.50 × 1.5 = $42.75; 6 × 42.75 = $256.50.|Итого: 1140 + 256.50 = $1 396.50.","Pay = часы × ставка + OT × ставка × 1.5","m_rate"],
["ma_ratio","A truck uses 14 L of fuel per 100 km. How much fuel is needed for 350 km?","Грузовик тратит 14 L на 100 km. Сколько на 350 km?",["49 L","25 L","4.9 L","35 L"],0,"На 1 km: 14 ÷ 100 = 0.14 L.|0.14 × 350 = 49 L.","Топливо = расход × расстояние","m_rate"],
["ma_ratio","5 m of pipe costs $32.50. At the same price, what do 8 m cost?","5 m трубы стоят $32.50. Сколько стоят 8 m?",["$52.00","$40.00","$20.31","$260.00"],0,"Цена 1 m: 32.50 ÷ 5 = $6.50.|8 × 6.50 = $52.00.","Unit price = цена ÷ количество","m_rate"],
["ma_ratio","3 workers can finish a job in 8 days. At the same rate, how many days would 4 workers need?","3 работника делают работу за 8 дней. За сколько дней сделают 4?",["6 days","10.7 days","12 days","5 days"],0,"Объём работы: 3 × 8 = 24 человеко-дня.|4 работника: 24 ÷ 4 = 6 дней.|Больше людей → меньше дней (обратная пропорция).","Работа = люди × дни","m_ratio",["6 дней","10.7 дня","12 дней","5 дней"]],
["ma_ratio","A truck travels 240 km in 3 h. What is its average speed?","Грузовик проехал 240 km за 3 h. Средняя скорость?",["80 km/h","720 km/h","60 km/h","243 km/h"],0,"v = d ÷ t = 240 ÷ 3 = 80 km/h.","v = d ÷ t","m_rate"],
/* уравнения */
["ma_alg","Solve: 3(y + 3y) = 12","Решите: 3(y + 3y) = 12",["y = 1","y = 4","y = 3","y = 0.75"],0,"В скобках подобные: y + 3y = 4y.|3 × 4y = 12y → 12y = 12.|y = 12 ÷ 12 = 1.","Подобные члены, потом деление","m_alg"],
["ma_alg","Solve: 5x − 7 = 18","Решите: 5x − 7 = 18",["x = 5","x = 2.2","x = 55","x = 3"],0,"Прибавим 7 к обеим сторонам: 5x = 25.|Разделим на 5: x = 5.|Проверка: 5 × 5 − 7 = 18 ✓","ax + b = c → x = (c − b) ÷ a","m_alg"],
["ma_alg","Solve: x/4 + 3 = 9","Решите: x/4 + 3 = 9",["x = 24","x = 48","x = 1.5","x = 6"],0,"Вычтем 3: x/4 = 6.|Умножим на 4: x = 24.","Обратные действия","m_alg"],
["ma_alg","Solve: 2(x − 3) = x + 4","Решите: 2(x − 3) = x + 4",["x = 10","x = 7","x = 1","x = −2"],0,"Раскроем скобки: 2x − 6 = x + 4.|Перенесём x влево, числа вправо: 2x − x = 4 + 6.|x = 10.","Перенос со сменой знака","m_alg"],
["ma_alg","Rearrange P = I²R to solve for R.","Выразите R из формулы P = I²R.",["R = P ÷ I²","R = P × I²","R = I² ÷ P","R = √(P ÷ I)"],0,"R умножен на I².|Чтобы освободить R, делим обе стороны на I²: R = P ÷ I².","Убираем множитель делением","m_formula"],
["ma_alg","Evaluate 3a² − 2b when a = 4 and b = 5.","Вычислите 3a² − 2b при a = 4 и b = 5.",["38","134","14","46"],0,"Степень сначала: a² = 16.|3 × 16 = 48; 2 × 5 = 10.|48 − 10 = 38. (134 — если ошибочно возвести в квадрат 3a.)","Подстановка + BEDMAS","m_formula"],
["ma_alg","The perimeter of a rectangle is P = 2(L + W). If P = 30 m and W = 5 m, find L.","Периметр прямоугольника P = 2(L + W). P = 30 m, W = 5 m. Найдите L.",["10 m","12.5 m","20 m","7.5 m"],0,"30 = 2(L + 5).|Разделим на 2: 15 = L + 5.|L = 10 m.","L = P ÷ 2 − W","m_formula"],
["ma_alg","Simplify: 4x + 3y − x + 2y","Упростите: 4x + 3y − x + 2y",["3x + 5y","5x + 5y","3x + y","7xy"],0,"Складываем x с x: 4x − x = 3x.|y с y: 3y + 2y = 5y.|Ответ 3x + 5y. x и y между собой не складываются.","Только подобные члены","m_alg"],
/* геометрия */
["ma_geo","What is the area of a rectangle 12 ft by 8 ft?","Площадь прямоугольника 12 ft на 8 ft?",["96 ft²","40 ft²","20 ft²","192 ft²"],0,"A = L × W = 12 × 8 = 96 ft².|40 ft — это периметр.","A = L × W","g_area"],
["ma_geo","What is the perimeter of a rectangle 12 ft by 8 ft?","Периметр прямоугольника 12 ft на 8 ft?",["40 ft","96 ft","20 ft","48 ft"],0,"P = 2(L + W) = 2(12 + 8) = 40 ft.","P = 2(L + W)","g_perim"],
["ma_geo","What is the area of a circle with a diameter of 6 m? (π = 3.14)","Площадь круга диаметром 6 m?",["28.26 m²","113.04 m²","18.84 m²","9.42 m²"],0,"Радиус = половина диаметра: r = 3 m.|A = π r² = 3.14 × 9 = 28.26 m².|113.04 — если подставить диаметр вместо радиуса.","A = π r²","g_area"],
["ma_geo","What is the circumference of a circle with a radius of 5 in? (π = 3.14)","Длина окружности радиусом 5 in?",["31.4 in","15.7 in","78.5 in","62.8 in"],0,"Диаметр: d = 2 × 5 = 10 in.|C = π × d = 3.14 × 10 = 31.4 in.","C = π d = 2π r","g_perim"],
["ma_geo","A cylindrical tank has a radius of 0.5 m and a height of 2 m. How many litres does it hold? (π = 3.14)","Цилиндрический бак: радиус 0.5 m, высота 2 m. Сколько литров вмещает?",["1 570 L","6 280 L","3 140 L","157 L"],0,"V = π r² h = 3.14 × 0.5² × 2 = 3.14 × 0.25 × 2 = 1.57 m³.|1 m³ = 1000 L → 1.57 × 1000 = 1570 L.","V = π r² h; 1 m³ = 1000 L","g_vol"],
["ma_geo","A concrete slab is 20 ft long, 12 ft wide and 6 in thick. How many cubic yards of concrete are needed?","Бетонная плита 20 ft × 12 ft толщиной 6 in. Сколько кубических ярдов бетона?",["4.44 yd³","53.3 yd³","40 yd³","120 yd³"],0,"Толщину в футы: 6 in = 0.5 ft.|V = 20 × 12 × 0.5 = 120 ft³.|1 yd³ = 27 ft³ → 120 ÷ 27 = 4.44 yd³.","V = L × W × H; 1 yd³ = 27 ft³","g_vol"],
["ma_geo","What is the area of a triangle with a base of 10 cm and a height of 6 cm?","Площадь треугольника: основание 10 cm, высота 6 cm?",["30 cm²","60 cm²","16 cm²","32 cm²"],0,"A = ½ × b × h = ½ × 10 × 6 = 30 cm².|60 — если забыть ½.","A = ½ b h","g_area"],
["ma_geo","A 14 ft × 12 ft floor is covered with 12 in × 12 in tiles. How many tiles are needed? (No waste.)","Пол 14 ft × 12 ft кладут плиткой 12 in × 12 in. Сколько плиток? (Без отходов.)",["168","52","24 192","84"],0,"Плитка 12 in × 12 in = 1 ft².|Площадь пола: 14 × 12 = 168 ft².|168 плиток.","Кол-во = площадь ÷ площадь плитки","g_area"],
["ma_geo","How many square inches are in 1 square foot?","Сколько квадратных дюймов в 1 квадратном футе?",["144 in²","12 in²","24 in²","1 728 in²"],0,"1 ft = 12 in, значит 1 ft² = 12 × 12 = 144 in².|1728 — это кубические дюймы в кубическом футе.","1 ft² = 144 in²","g_area"],
["ma_geo","A box measures 30 cm × 20 cm × 10 cm. How many litres does it hold?","Коробка 30 cm × 20 cm × 10 cm. Сколько литров вмещает?",["6 L","60 L","0.6 L","6 000 L"],0,"V = 30 × 20 × 10 = 6000 cm³.|1 L = 1000 cm³ → 6000 ÷ 1000 = 6 L.","1 L = 1000 cm³","g_vol"],
["ma_geo","A wall is 3 m high and 12 m long. It needs two coats of paint. 1 L covers 10 m². How many litres are needed?","Стена 3 m × 12 m, нужно 2 слоя. 1 L покрывает 10 m². Сколько литров?",["7.2 L","3.6 L","72 L","14.4 L"],0,"Площадь: 3 × 12 = 36 m².|Два слоя: 36 × 2 = 72 m².|72 ÷ 10 = 7.2 L (покупают 8 L, округляя вверх).","L = площадь × слои ÷ покрытие","g_area"],
/* треугольники и углы */
["ma_tri","A ladder reaches 12 ft up a wall. Its base is 5 ft from the wall. How long is the ladder?","Лестница достаёт до высоты 12 ft, основание в 5 ft от стены. Длина лестницы?",["13 ft","17 ft","11 ft","7 ft"],0,"Лестница — гипотенуза: c² = 12² + 5² = 144 + 25 = 169.|c = √169 = 13 ft.","c = √(a² + b²)","g_pyth"],
["ma_tri","A right triangle has legs of 6 and 8. What is the hypotenuse?","Катеты прямоугольного треугольника 6 и 8. Гипотенуза?",["10","14","48","100"],0,"6² + 8² = 36 + 64 = 100.|√100 = 10. (Тройка 6-8-10 = удвоенная 3-4-5.)","c = √(a² + b²)","g_pyth"],
["ma_tri","The hypotenuse of a right triangle is 25 and one leg is 7. What is the other leg?","Гипотенуза 25, один катет 7. Другой катет?",["24","18","26","32"],0,"Ищем катет — вычитаем квадраты: 25² − 7² = 625 − 49 = 576.|√576 = 24.","a = √(c² − b²)","g_pyth"],
["ma_tri","Two angles of a triangle are 47° and 68°. What is the third angle?","Два угла треугольника 47° и 68°. Третий угол?",["65°","115°","295°","45°"],0,"Сумма углов треугольника 180°.|180 − (47 + 68) = 180 − 115 = 65°.","A + B + C = 180°","g_angle"],
["ma_tri","What is the complement of a 35° angle?","Чему равен дополнительный (complementary) угол к 35°?",["55°","145°","325°","35°"],0,"Complementary — в сумме 90°.|90 − 35 = 55°. (145° — это supplementary, до 180°.)","Complementary: 90°","g_angle"],
["ma_tri","An angle of 135° is:","Угол 135° — это:",["obtuse","acute","right","straight"],0,"Больше 90°, но меньше 180° → тупой (obtuse).","acute < 90° < obtuse < 180°","g_angle",["тупой","острый","прямой","развёрнутый"]],
["ma_tri","What is the length of the diagonal of a 9 m × 12 m rectangle?","Длина диагонали прямоугольника 9 m × 12 m?",["15 m","21 m","108 m","10.5 m"],0,"Диагональ делит прямоугольник на два прямоугольных треугольника.|√(9² + 12²) = √(81 + 144) = √225 = 15 m.","d = √(L² + W²)","g_pyth"],
["ma_tri","Three angles of a quadrilateral are 90°, 90° and 110°. What is the fourth angle?","Три угла четырёхугольника 90°, 90° и 110°. Четвёртый?",["70°","110°","90°","250°"],0,"Сумма углов четырёхугольника 360°.|360 − (90 + 90 + 110) = 360 − 290 = 70°.","Сумма = 360°","g_angle"],

/* ===== SCIENCE — дополнительно (школьная программа) ===== */
["matter","A solution with a pH of 3 is:","Раствор с pH 3 — это:",["acidic","basic","neutral","a pure element"],0,"Шкала pH: меньше 7 — кислота (acid), 7 — нейтрально, больше 7 — щёлочь (base).|3 < 7 → кислотный.","pH < 7 кислота","chem",["кислотный","щелочной","нейтральный","чистый элемент"]],
["matter","Which is a chemical change?","Что является химическим изменением?",["iron rusting","ice melting","sugar dissolving in water","cutting wire"],0,"Химическое изменение — появляется новое вещество.|Ржавчина (rust) — новое вещество (оксид железа).|Таяние, растворение, резка — физические изменения.","Новое вещество → химическое","chem",["железо ржавеет","лёд тает","сахар растворяется","резка провода"]],
["matter","The chemical symbol Cu stands for:","Химический символ Cu обозначает:",["copper","calcium","carbon","chlorine"],0,"Cu — от латинского cuprum — медь.|Calcium — Ca, carbon — C, chlorine — Cl.","","chem",["медь","кальций","углерод","хлор"]],
["matter","Which three things are needed for a fire to burn?","Что нужно для горения (fire triangle)?",["fuel, heat and oxygen","fuel, water and oxygen","heat, nitrogen and fuel","oxygen, carbon dioxide and heat"],0,"Треугольник огня: топливо (fuel), тепло (heat), кислород (oxygen).|Убери одно — огонь погаснет.","fuel + heat + oxygen","chem",["топливо, тепло и кислород","топливо, вода и кислород","тепло, азот и топливо","кислород, CO₂ и тепло"]],
["matter","At a high altitude, water boils at a temperature that is:","На большой высоте вода кипит при температуре:",["lower than 100 °C","higher than 100 °C","exactly 100 °C","below 0 °C"],0,"На высоте давление воздуха меньше.|Чем меньше давление, тем ниже точка кипения → ниже 100 °C.","Давление ↓ → точка кипения ↓","states",["ниже 100 °C","выше 100 °C","ровно 100 °C","ниже 0 °C"]],
["matter","Dry ice (solid CO₂) turning directly into gas is called:","Сухой лёд (твёрдый CO₂) переходит прямо в газ. Это:",["sublimation","condensation","melting","evaporation"],0,"Твёрдое → сразу газ, минуя жидкость = sublimation (сублимация).","solid → gas: sublimation","states",["сублимация","конденсация","плавление","испарение"]],
["work","A single fixed pulley:","Один неподвижный блок:",["only changes the direction of the force","doubles the force","halves the distance","increases the work done"],0,"Неподвижный блок висит на месте, MA = 1.|Он только меняет направление: тянешь вниз — груз идёт вверх.","Fixed pulley: MA = 1","simple",["только меняет направление силы","удваивает силу","уменьшает путь вдвое","увеличивает работу"]],
["work","A block and tackle has 4 rope segments supporting the load. What effort lifts an 800 N load (ignore friction)?","Полиспаст: груз держат 4 ветви верёвки. Какое усилие поднимет 800 N (без трения)?",["200 N","3 200 N","400 N","800 N"],0,"MA = числу несущих ветвей = 4.|Усилие = 800 ÷ 4 = 200 N.|Зато верёвку придётся вытянуть в 4 раза длиннее.","Усилие = вес ÷ MA","simple"],
["work","A ramp is 10 m long and rises 2 m. What is its ideal mechanical advantage?","Рампа длиной 10 m поднимается на 2 m. Идеальный выигрыш в силе?",["5","20","0.2","8"],0,"MA наклонной плоскости = длина ÷ высота.|10 ÷ 2 = 5.","MA = длина ÷ высота","simple"],
["elec","A circuit has 2.5 A flowing for 4 s. How much charge passes?","Ток 2.5 A течёт 4 s. Какой заряд прошёл?",["10 C","1.6 C","0.625 C","6.5 C"],0,"Заряд = ток × время.|Q = 2.5 × 4 = 10 C (кулон).","Q = I × t","charge"],
["heat","Which material is the best thermal insulator?","Какой материал — лучший теплоизолятор?",["foam (plastic with trapped air)","copper","aluminum","steel"],0,"Металлы хорошо проводят тепло.|Пенопласт держит неподвижный воздух в мелких ячейках → плохо проводит тепло → хороший изолятор.","","htrans",["пенопласт (пластик с воздухом)","медь","алюминий","сталь"]],
["mech","A car travels 150 km in 2.5 h. What is its average speed?","Машина проехала 150 km за 2.5 h. Средняя скорость?",["60 km/h","375 km/h","16.7 km/h","152.5 km/h"],0,"v = d ÷ t = 150 ÷ 2.5 = 60 km/h.","v = d ÷ t","motion"],

/* ===== MILLWRIGHT ===== */
["mw_drive","A 1 750 rpm motor has a 6 in sheave driving a 14 in sheave. What is the speed of the driven shaft?","Мотор 1750 rpm, шкив 6 in, ведомый шкив 14 in. Скорость ведомого вала?",["750 rpm","4 083 rpm","1 750 rpm","1 236 rpm"],0,"n₁ × d₁ = n₂ × d₂.|n₂ = 1750 × 6 ÷ 14 = 10 500 ÷ 14 = 750 rpm.|Ведомый шкив больше → вал медленнее.","n₂ = n₁ × d₁ ÷ d₂","gears"],
["mw_drive","A 15-tooth sprocket turning at 600 rpm drives a 45-tooth sprocket. What is the speed of the driven sprocket?","Звёздочка 15 зубьев, 600 rpm, крутит звёздочку 45 зубьев. Скорость ведомой?",["200 rpm","1 800 rpm","600 rpm","400 rpm"],0,"n₂ = 600 × 15 ÷ 45 = 9000 ÷ 45 = 200 rpm.","n₂ = n₁ × T₁ ÷ T₂","mw_belt"],
["mw_drive","Gear A (20 teeth) drives gear B (40 teeth). Gear C (15 teeth) is on the same shaft as B and drives gear D (45 teeth). Gear A turns at 1 200 rpm. What is the speed of D?","Шестерня A (20 зуб.) крутит B (40). На одном валу с B стоит C (15), она крутит D (45). A = 1200 rpm. Скорость D?",["200 rpm","600 rpm","400 rpm","7 200 rpm"],0,"Первая пара: 1200 × 20 ÷ 40 = 600 rpm (B и C на одном валу — у C тоже 600).|Вторая пара: 600 × 15 ÷ 45 = 200 rpm.|Общее передаточное число 2 × 3 = 6; 1200 ÷ 6 = 200.","Общее ratio = ratio₁ × ratio₂","gears",null,true],
["mw_drive","An idler gear placed between a driver gear and a driven gear:","Паразитная шестерня (idler) между ведущей и ведомой:",["makes the driven gear turn the same way as the driver; the ratio is unchanged","doubles the output speed","halves the output torque","increases the gear ratio"],0,"Без idler две шестерни крутятся в разные стороны.|С idler ведомая крутится в ту же сторону, что и ведущая.|Скорость ведомой зависит только от ведущей и ведомой — idler на неё не влияет.","","gears",["ведомая крутится в ту же сторону, что ведущая; передаточное число не меняется","удваивает скорость","вдвое уменьшает момент","увеличивает передаточное число"]],
["mw_drive","Two external gears in mesh rotate:","Две сцепленные внешние шестерни вращаются:",["in opposite directions","in the same direction","at the same speed always","only clockwise"],0,"Зубья толкают друг друга → вращение в противоположные стороны.","","gears",["в противоположные стороны","в одну сторону","всегда с одинаковой скоростью","только по часовой"]],
["mw_drive","When a gear reducer lowers the output speed, the output torque:","Редуктор снижает скорость на выходе. Момент на выходе:",["increases","decreases","stays the same","becomes zero"],0,"Мощность (без потерь) одна и та же: P = torque × speed.|Скорость ↓ → момент ↑ во столько же раз.","Torque × rpm ≈ const","gears"],
["mw_drive","A V-belt has a span of 32 in. Using 1/64 in of deflection per inch of span, what deflection is correct?","Пролёт клинового ремня 32 in. Прогиб 1/64 in на каждый дюйм пролёта. Какой прогиб правильный?",["1/2 in","1/32 in","2 in","1/4 in"],0,"Прогиб = пролёт × 1/64.|32 ÷ 64 = 1/2 in.","Прогиб = span ÷ 64","mw_belt"],
["mw_drive","One belt in a matched set of V-belts breaks. What should be done?","В комплекте клиновых ремней порвался один. Что делать?",["replace the whole set","replace only the broken belt","remove the broken belt and run","tighten the other belts more"],0,"Старые ремни вытянуты, новый короче — он возьмёт всю нагрузку и быстро порвётся.|Поэтому меняют весь комплект (matched set).","","mw_belt",["заменить весь комплект","заменить только порванный","снять порванный и работать","сильнее натянуть остальные"]],
["mw_drive","An 8 in pulley turns at 1 200 rpm. What is the belt speed in ft/min? (π = 3.14)","Шкив 8 in, 1200 rpm. Скорость ремня в ft/min?",["2 512 ft/min","30 144 ft/min","9 600 ft/min","804 ft/min"],0,"За оборот ремень проходит длину окружности: 3.14 × 8 = 25.12 in.|В футах: 25.12 ÷ 12 = 2.093 ft.|× 1200 rpm = 2512 ft/min. (30 144 — если не перевести дюймы в футы.)","Belt speed = π × d × rpm","mw_belt"],
["mw_drive","A 12-tooth pinion drives a 48-tooth gear. How far does the gear turn for each full turn of the pinion?","Шестерня-пиньон 12 зубьев крутит колесо 48 зубьев. На сколько повернётся колесо за один оборот пиньона?",["1/4 turn","4 turns","1/2 turn","12 turns"],0,"За оборот пиньон проводит 12 зубьев.|Колесо повернётся на 12 из 48 зубьев = 1/4 оборота.|Передаточное число 4 : 1.","Ratio = 48 ÷ 12 = 4","gears",["1/4 оборота","4 оборота","1/2 оборота","12 оборотов"]],
["mw_drive","A motor delivers 20 ft·lb of torque into a 3 : 1 speed reducer. Ignoring losses, what is the output torque?","Мотор даёт 20 ft·lb на редуктор 3 : 1. Без потерь момент на выходе?",["60 ft·lb","6.67 ft·lb","23 ft·lb","20 ft·lb"],0,"Редуктор 3 : 1 снижает скорость в 3 раза и во столько же раз увеличивает момент.|20 × 3 = 60 ft·lb.","Torque_out = torque_in × ratio","gears"],
["mw_drive","Sheaves that are not in line (misaligned) mainly cause:","Шкивы не в одной плоскости. К чему это приводит в первую очередь?",["rapid belt and sheave wear","higher motor voltage","lower belt tension only","no effect"],0,"Ремень заходит в канавку под углом → трётся о борта.|Быстрый износ ремня и шкивов, шум, нагрев.","","mw_belt",["быстрый износ ремня и шкивов","повышение напряжения мотора","только меньшее натяжение","ни к чему"]],
/* измерения */
["mw_meas","On an inch micrometer the sleeve shows the \"3\" line plus 2 small divisions, and the thimble reads 12. What is the reading?","Дюймовый микрометр: на гильзе видна цифра «3» и ещё 2 маленьких деления, на барабане 12. Показание?",["0.362 in","0.312 in","0.3212 in","0.350 in"],0,"«3» = 0.300 in.|2 маленьких деления × 0.025 = 0.050 in.|Барабан 12 × 0.001 = 0.012 in.|0.300 + 0.050 + 0.012 = 0.362 in.","0.100 × цифра + 0.025 × деления + 0.001 × барабан","mw_meas"],
["mw_meas","One full turn of the thimble on a standard inch micrometer moves the spindle:","Один полный оборот барабана дюймового микрометра перемещает шпиндель на:",["0.025 in","0.001 in","0.100 in","0.040 in"],0,"Винт имеет 40 ниток на дюйм.|1 ÷ 40 = 0.025 in за оборот.","1 оборот = 1/40 = 0.025 in","mw_meas"],
["mw_meas","Each division on the thimble of a standard inch micrometer equals:","Одно деление барабана дюймового микрометра равно:",["0.001 in","0.025 in","0.010 in","0.0001 in"],0,"На барабане 25 делений, оборот = 0.025 in.|0.025 ÷ 25 = 0.001 in (одна тысячная, one thou).","0.025 ÷ 25 = 0.001","mw_meas"],
["mw_meas","A metric micrometer shows 7 mm on the sleeve, the 0.5 mm line is visible, and the thimble reads 28. What is the reading?","Метрический микрометр: на гильзе 7 mm, видна линия 0.5 mm, барабан 28. Показание?",["7.78 mm","7.28 mm","7.528 mm","10.3 mm"],0,"Целые: 7 mm.|Видна полумиллиметровая линия: + 0.5 mm.|Барабан: 28 × 0.01 = 0.28 mm.|7 + 0.5 + 0.28 = 7.78 mm.","мм + 0.5 + 0.01 × барабан","mw_meas"],
["mw_meas","A shaft is specified as 1.500 in ± 0.002 in. Which range is acceptable?","Вал: 1.500 in ± 0.002 in. Какой диапазон допустим?",["1.498 to 1.502 in","1.500 to 1.502 in","1.480 to 1.520 in","1.498 to 1.500 in"],0,"± значит в обе стороны.|1.500 − 0.002 = 1.498; 1.500 + 0.002 = 1.502.","Допуск ± — вверх и вниз","mw_meas",["от 1.498 до 1.502 in","от 1.500 до 1.502 in","от 1.480 до 1.520 in","от 1.498 до 1.500 in"]],
["mw_meas","Which tool is used to measure shaft runout?","Каким инструментом измеряют биение вала (runout)?",["dial indicator","tape measure","protractor","steel rule"],0,"Индикатор часового типа ставят на вал и медленно проворачивают — стрелка показывает биение в тысячных дюйма.","","mw_meas",["индикатор часового типа","рулетка","транспортир","металлическая линейка"]],
["mw_meas","Convert 0.250 in to millimetres.","Переведите 0.250 in в миллиметры.",["6.35 mm","9.84 mm","0.635 mm","2.54 mm"],0,"mm = in × 25.4.|0.250 × 25.4 = 6.35 mm.","mm = in × 25.4","conv"],
["mw_meas","Convert 12 mm to inches. (1 in = 25.4 mm)","Переведите 12 mm в дюймы.",["0.472 in","304.8 in","0.12 in","2.117 in"],0,"Дюйм больше миллиметра → делим.|12 ÷ 25.4 = 0.472 in.","in = mm ÷ 25.4","conv"],
["mw_meas","A feeler gauge is used to measure:","Щуп (feeler gauge) измеряет:",["small gaps and clearances","shaft speed","electrical resistance","pipe pressure"],0,"Набор тонких пластин известной толщины. Подбирают пластину, которая входит в зазор с лёгким сопротивлением.","","mw_meas",["маленькие зазоры","скорость вала","электрическое сопротивление","давление в трубе"]],
["mw_meas","0.001 in is commonly called:","0.001 in в мастерской называют:",["one thou","one micron","one gauge","one pitch"],0,"Одна тысячная дюйма = one thou (или one mil).|Микрон — 0.001 mm, это намного меньше.","1 thou = 0.001 in = 0.0254 mm","mw_meas",["одна тысячная (thou)","один микрон","один калибр","один шаг"]],
/* резьба, крепёж, момент */
["mw_fast","In the thread size 1/2-13 UNC, the number 13 means:","В размере резьбы 1/2-13 UNC число 13 означает:",["threads per inch","bolt length in inches","bolt grade","thread depth in thou"],0,"1/2 — диаметр (дюйм), 13 — число ниток на дюйм (TPI), UNC — крупная унифицированная резьба.","","mw_thread",["ниток на дюйм","длину болта","класс прочности","глубину резьбы"]],
["mw_fast","What is the pitch of a 20 TPI thread?","Какой шаг у резьбы 20 TPI?",["0.050 in","0.020 in","20 in","0.500 in"],0,"Pitch = 1 ÷ TPI.|1 ÷ 20 = 0.050 in.","Pitch = 1 ÷ TPI","mw_thread"],
["mw_fast","Compared with a UNC bolt of the same diameter, a UNF bolt has:","По сравнению с болтом UNC того же диаметра, у UNF:",["more threads per inch","fewer threads per inch","a larger diameter","no threads"],0,"F = fine (мелкая) → нитки чаще → больше TPI, шаг меньше.|Пример: 1/2-13 UNC и 1/2-20 UNF.","","mw_thread",["больше ниток на дюйм","меньше ниток на дюйм","больший диаметр","нет резьбы"]],
["mw_fast","How many radial lines are on the head of an SAE Grade 8 bolt?","Сколько радиальных черт на головке болта SAE Grade 8?",["6","8","3","0"],0,"Grade 2 — без черт, Grade 5 — 3 черты, Grade 8 — 6 черт.|Правило: число черт + 2 = класс.","Grade = черты + 2","mw_thread"],
["mw_fast","In the metric thread M12 × 1.75, the 1.75 is:","В метрической резьбе M12 × 1.75 число 1.75 — это:",["the pitch in mm","the length in mm","the bolt grade","threads per inch"],0,"M12 — диаметр 12 mm.|1.75 — шаг (расстояние между нитками) в миллиметрах.","","mw_thread",["шаг в mm","длина в mm","класс прочности","ниток на дюйм"]],
["mw_fast","A 50 lb force is applied at the end of an 18 in wrench. What torque is produced?","На конец ключа 18 in давят силой 50 lb. Какой момент?",["75 ft·lb","900 ft·lb","68 ft·lb","33.3 ft·lb"],0,"Плечо в футах: 18 ÷ 12 = 1.5 ft.|T = F × r = 50 × 1.5 = 75 ft·lb.|900 — это in·lb (900 ÷ 12 = 75).","T = F × r","torque"],
["mw_fast","A bolt must be torqued to 120 ft·lb using a 24 in wrench. What force is needed at the end of the wrench?","Болт нужно затянуть на 120 ft·lb ключом 24 in. Какая сила нужна на конце ключа?",["60 lb","5 lb","2 880 lb","10 lb"],0,"24 in = 2 ft.|F = T ÷ r = 120 ÷ 2 = 60 lb.","F = T ÷ r","torque"],
["mw_fast","Convert 30 ft·lb to in·lb.","Переведите 30 ft·lb в in·lb.",["360 in·lb","2.5 in·lb","30 in·lb","42 in·lb"],0,"1 ft = 12 in → 1 ft·lb = 12 in·lb.|30 × 12 = 360 in·lb.","in·lb = ft·lb × 12","torque"],
["mw_fast","The bolts on an 8-bolt flange should be tightened:","Болты фланца на 8 болтов затягивают:",["in a crisscross (star) pattern, in stages","one at a time to full torque, going around","only the top bolts","in any order at once"],0,"Крест-накрест (звездой) и в несколько проходов (например 30% → 60% → 100%).|Так фланец прижимается ровно и прокладка не перекашивается.","","mw_thread",["крест-накрест, в несколько проходов","по одному сразу до конца, по кругу","только верхние","в любом порядке сразу"]],
["mw_fast","A nut on a 13 TPI thread is turned 26 full turns. How far does it move?","Гайку на резьбе 13 TPI повернули на 26 полных оборотов. На сколько она сместилась?",["2 in","1/2 in","26 in","13 in"],0,"13 оборотов = 1 in.|26 ÷ 13 = 2 in.","Путь = обороты ÷ TPI","mw_thread"],
/* гидравлика */
["mw_fluid","A hydraulic cylinder has a 4 in bore and works at 1 000 psi. What is the extending force? (A = 0.7854 × D²)","Гидроцилиндр диаметром 4 in, давление 1000 psi. Сила при выдвижении?",["12 566 lb","4 000 lb","3 142 lb","50 265 lb"],0,"Площадь: 0.7854 × 4² = 0.7854 × 16 = 12.566 in².|F = P × A = 1000 × 12.566 = 12 566 lb.|50 265 — если взять π × D² (диаметр вместо радиуса).","F = P × A; A = 0.7854 D²","mw_hyd"],
["mw_fluid","The same 4 in cylinder has a 2 in rod. At 1 000 psi, what is the retracting force?","У того же цилиндра 4 in шток 2 in. При 1000 psi сила при втягивании?",["9 425 lb","12 566 lb","3 142 lb","6 283 lb"],0,"При втягивании масло давит на кольцо: площадь поршня минус площадь штока.|Шток: 0.7854 × 2² = 3.142 in².|12.566 − 3.142 = 9.425 in².|F = 1000 × 9.425 = 9 425 lb.","A_ret = A_поршня − A_штока","mw_hyd",null,true],
["mw_fluid","A pressure of 500 psi acts on a 10 in² piston. What is the force?","Давление 500 psi действует на поршень 10 in². Сила?",["5 000 lb","50 lb","510 lb","0.02 lb"],0,"F = P × A = 500 × 10 = 5000 lb.","F = P × A","mw_hyd"],
["mw_fluid","A cylinder with a 4 in² piston must push 6 000 lb. What pressure is needed?","Цилиндр с поршнем 4 in² должен толкать 6000 lb. Какое давление нужно?",["1 500 psi","24 000 psi","600 psi","6 004 psi"],0,"P = F ÷ A = 6000 ÷ 4 = 1500 psi.","P = F ÷ A","mw_hyd"],
["mw_fluid","Which component limits the maximum pressure in a hydraulic system?","Какой элемент ограничивает максимальное давление в гидросистеме?",["relief valve","check valve","filter","reservoir"],0,"Relief valve открывается при заданном давлении и сбрасывает масло в бак — защищает насос, шланги и цилиндры.","","mw_hyd",["предохранительный клапан","обратный клапан","фильтр","бак"]],
["mw_fluid","A check valve allows flow:","Обратный клапан (check valve) пропускает поток:",["in one direction only","in both directions","only when the pump is off","only above 3 000 psi"],0,"Check valve — как ниппель: туда пропускает, обратно — нет.","","mw_hyd",["только в одну сторону","в обе стороны","только при выключенном насосе","только выше 3000 psi"]],
["mw_fluid","Why is oil used instead of air in a heavy hydraulic press?","Почему в тяжёлом прессе используют масло, а не воздух?",["oil is nearly incompressible","oil is lighter than air","air cannot carry pressure","oil is cheaper than air"],0,"Жидкость почти не сжимается → движение точное и жёсткое, можно получить огромные силы.|Воздух сжимается, как пружина.","","pressure",["масло почти не сжимается","масло легче воздуха","воздух не передаёт давление","масло дешевле воздуха"]],
["mw_fluid","A 4-way directional control valve is typically used to:","4-ходовой распределитель (4-way valve) обычно используют, чтобы:",["extend and retract a double-acting cylinder","filter the oil","cool the oil","measure flow"],0,"У 4-way valve четыре канала: P (насос), T (бак), A и B (две полости цилиндра).|Переключением подаёт масло то в A, то в B → цилиндр выдвигается и втягивается.","P, T, A, B","mw_hyd",["выдвигать и втягивать цилиндр двойного действия","фильтровать масло","охлаждать масло","измерять расход"]],
["mw_fluid","In a hydraulic system, the pump creates:","В гидросистеме насос создаёт:",["flow; pressure appears when the flow meets resistance","pressure only, with no flow","a vacuum in the cylinder","heat to move the oil"],0,"Насос гонит масло (расход, flow).|Давление возникает, когда потоку что-то мешает: нагрузка на цилиндр, сужение, клапан.","","mw_hyd",["поток; давление появляется, когда поток встречает сопротивление","только давление без потока","вакуум в цилиндре","тепло, чтобы двигать масло"]],
["mw_fluid","Cavitation in a centrifugal pump is mainly caused by:","Кавитацию в центробежном насосе в основном вызывает:",["too low pressure at the pump inlet","too high discharge pressure","a cold motor","an oversized coupling"],0,"При низком давлении на входе жидкость закипает и образует пузырьки пара.|Пузырьки схлопываются на крыльчатке → шум «камешков», выбоины на металле.","","mw_hyd",["слишком низкое давление на входе","слишком высокое давление на выходе","холодный мотор","слишком большая муфта"],true],
["mw_fluid","A compressor gauge reads 100 psi. About what is the absolute pressure at sea level?","Манометр компрессора показывает 100 psi. Абсолютное давление на уровне моря примерно?",["114.7 psia","85.3 psia","100 psia","14.7 psia"],0,"Манометр показывает давление сверх атмосферного (psig).|Атмосфера на уровне моря ≈ 14.7 psi.|100 + 14.7 = 114.7 psia.","psia = psig + 14.7","pressure",null,true],
/* подшипники, выравнивание */
["mw_bear","A ball bearing numbered 6205 has a bore (inside diameter) of:","Шарикоподшипник 6205. Внутренний диаметр?",["25 mm","5 mm","20 mm","62 mm"],0,"Последние две цифры 05.|Для 04 и больше: × 5 → 05 × 5 = 25 mm.","Bore = последние 2 цифры × 5 mm","mw_bear"],
["mw_bear","Which bearing type best carries combined radial and thrust loads, as in a wheel hub?","Какой подшипник лучше всего держит радиальную и осевую нагрузку вместе (как в ступице колеса)?",["tapered roller bearing","needle bearing","plain sleeve bushing","cylindrical roller bearing"],0,"Ролики конические и стоят под углом → держат и радиальную, и осевую нагрузку.|Поэтому их ставят в ступицы, редукторы.","","mw_bear",["конический роликовый","игольчатый","втулка скольжения","цилиндрический роликовый"]],
["mw_bear","A thrust load on a bearing acts:","Осевая (thrust) нагрузка на подшипник действует:",["along the shaft axis","at right angles to the shaft","only when the shaft stops","only on the outer race"],0,"Thrust (axial) — вдоль вала.|Radial — поперёк вала (вес, натяжение ремня).","","mw_bear",["вдоль оси вала","поперёк вала","только при остановке вала","только на наружное кольцо"]],
["mw_bear","Putting too much grease into a bearing usually causes:","Слишком много смазки в подшипнике обычно приводит к:",["overheating","lower friction","longer life","quieter running"],0,"Шарики «месят» лишнюю смазку → растёт трение и температура → смазка разрушается, уплотнения выдавливаются.","","mw_bear",["перегреву","меньшему трению","более долгой службе","более тихой работе"]],
["mw_bear","When pressing a bearing onto a shaft, the force should be applied to:","При напрессовке подшипника на вал усилие прикладывают к:",["the inner ring","the outer ring","the cage","the balls"],0,"На валу тугая посадка у ВНУТРЕННЕГО кольца — давим именно на него.|Если давить на наружное, сила идёт через шарики → вмятины на дорожках.","","mw_bear",["внутреннему кольцу","наружному кольцу","сепаратору","шарикам"]],
["mw_bear","A rim dial indicator on a coupling shows a total indicator reading (TIR) of 0.016 in. What is the actual offset?","Индикатор на ободе муфты показал TIR 0.016 in. Фактическое смещение валов?",["0.008 in","0.016 in","0.032 in","0.004 in"],0,"При полном обороте индикатор проходит смещение дважды (сверху и снизу).|Смещение = TIR ÷ 2 = 0.016 ÷ 2 = 0.008 in.","Offset = TIR ÷ 2","mw_align"],
["mw_bear","Thin metal plates placed under motor feet to correct height during alignment are called:","Тонкие металлические пластины под лапы мотора для регулировки высоты называются:",["shims","gaskets","washers","keys"],0,"Shims (шимы) бывают разной толщины, например 0.002, 0.005, 0.010 in.","","mw_align",["шимы (подкладки)","прокладки","шайбы","шпонки"]],
["mw_bear","Before aligning a motor to a pump, you should first check and correct:","Перед выравниванием мотора с насосом сначала проверяют и устраняют:",["soft foot","gear backlash","pump cavitation","belt tension"],0,"Soft foot — когда одна лапа не прилегает к раме. При затяжке болта корпус перекашивается, и выравнивание «уплывает».","","mw_align",["мягкую лапу","люфт шестерён","кавитацию насоса","натяжение ремня"]],
["mw_bear","The two basic types of shaft misalignment are:","Два основных вида несоосности валов:",["parallel (offset) and angular","radial and thrust","static and dynamic","coarse and fine"],0,"Parallel (offset) — оси параллельны, но смещены.|Angular — оси пересекаются под углом.|Обычно есть обе сразу.","","mw_align",["параллельная (смещение) и угловая","радиальная и осевая","статическая и динамическая","грубая и точная"]],
/* такелаж и безопасность */
["mw_rig","A 2 000 lb load is lifted with a 2-leg bridle. Each leg is at 60° to the horizontal. What is the tension in each leg? (factor at 60° = 1.155)","Груз 2000 lb поднимают двумя ветвями стропа под 60° к горизонту. Нагрузка на каждую ветвь? (коэфф. 1.155)",["1 155 lb","1 000 lb","2 000 lb","866 lb"],0,"Делим вес на 2 ветви: 2000 ÷ 2 = 1000 lb.|Умножаем на коэффициент угла: 1000 × 1.155 = 1155 lb.","Ветвь = вес ÷ n × коэфф.","mw_rig"],
["mw_rig","The same 2 000 lb load is lifted with the two legs at 30° to the horizontal. What is the tension in each leg? (factor at 30° = 2.000)","Тот же груз 2000 lb, ветви под 30° к горизонту. Нагрузка на ветвь? (коэфф. 2.000)",["2 000 lb","500 lb","1 000 lb","1 155 lb"],0,"2000 ÷ 2 = 1000 lb.|× 2.000 = 2000 lb на КАЖДУЮ ветвь — столько же, сколько весь груз!|Поэтому углы меньше 30° не используют.","Ветвь = вес ÷ n × коэфф.","mw_rig"],
["mw_rig","As the sling angle measured from the horizontal gets smaller, the tension in each sling leg:","Чем меньше угол стропа к горизонту, тем нагрузка на каждую ветвь:",["increases","decreases","stays the same","becomes zero"],0,"Чем более плоско стропы, тем больше они «растягивают» груз в стороны.|Нагрузка растёт: 90° — ×1, 60° — ×1.155, 45° — ×1.414, 30° — ×2.","Коэфф. = 1 ÷ sin(угла)","mw_rig"],
["mw_rig","On rigging hardware, WLL stands for:","На такелаже WLL означает:",["working load limit","weight lifting level","wire length limit","welded link load"],0,"WLL — working load limit: максимальная рабочая нагрузка. Превышать нельзя.","","mw_rig",["предельная рабочая нагрузка","уровень подъёма веса","предел длины троса","нагрузка сварного звена"]],
["mw_rig","After locking and tagging out a machine, before starting work you must:","После блокировки и маркировки машины, перед началом работы нужно:",["try to start it to verify zero energy","remove your lock","tell the operator to restart it","test the lock with a hammer"],0,"Последний шаг LOTO — try-out: попытаться запустить и убедиться, что машина не работает и энергии нет.|Только потом начинать работу.","Отключить → замок → бирка → сброс → проверка","mw_safe",["попытаться запустить, чтобы проверить отсутствие энергии","снять свой замок","попросить оператора включить","проверить замок молотком"]],
["mw_rig","Three millwrights work on the same locked-out machine. How should it be locked?","Три слесаря работают на одной заблокированной машине. Как её блокируют?",["each worker applies his or her own personal lock","one lock for the whole crew","the supervisor's lock only","no lock if the switch is off"],0,"Каждый ставит свой личный замок (через групповую блок-скобу — hasp).|Машину можно включить только когда сняты ВСЕ замки — каждый защищён своим.","","mw_safe",["каждый ставит свой личный замок","один замок на всю бригаду","только замок мастера","без замка, если выключено"]],
["mw_rig","A raised hydraulic cylinder holding up a load is an example of:","Поднятый гидроцилиндр, удерживающий груз, — пример:",["stored (residual) energy","electrical energy","no energy","chemical energy"],0,"Даже при выключенном насосе груз давит на масло — это остаточная энергия.|Перед работой груз опускают или ставят механическую подпорку (block).","","mw_safe",["накопленной (остаточной) энергии","электрической энергии","отсутствия энергии","химической энергии"]],
["mw_rig","In Canada, a Safety Data Sheet (SDS) for a product tells you:","В Канаде паспорт безопасности (SDS) продукта сообщает:",["its hazards, safe handling and first aid","its price","its expiry date only","who made the container"],0,"SDS по системе WHMIS: опасности, защита (PPE), хранение, первая помощь, что делать при разливе.","","mw_safe",["опасности, безопасное обращение и первую помощь","цену","только срок годности","кто сделал ёмкость"]]
];
const firstNew = BANK.length;
NEW.forEach(r=>{ BANK.push(r); if(r[9]) DEEP_KEYS.push(r[1]); });
window.NEW_COUNT = NEW.length;

/* ---------- генераторы: математика и millwright ---------- */
const gcd=(a,b)=>b?gcd(b,a%b):a;
function frac(n,d){ // n/d → "2 3/8"
  const neg=n<0; n=Math.abs(n); const g=gcd(n,d); n/=g; d/=g;
  const w=Math.floor(n/d), r=n%d; let s = r===0? String(w) : (w? w+" "+r+"/"+d : r+"/"+d);
  return (neg?"−":"")+s;
}
function four(correct, wrongs, alt){
  const out=[correct]; const seen=new Set([correct]);
  for(const w of wrongs){ if(w!=null && !seen.has(w)){seen.add(w);out.push(w);} if(out.length===4) break; }
  let k=1; while(out.length<4 && k<50){ const w=alt(k++); if(!seen.has(w)){seen.add(w);out.push(w);} }
  return out;
}
const money=x=>"$"+x.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g," ");
const ftin=i=>{const f=Math.floor(i/12),r=i%12;return `${f}' ${r}"`;};
const MG = [
 ["ma_num","m_order",()=>{const a=R(3,12),b=R(2,9),c=R(2,9),d=R(2,9);const v=a*b+c*d;
   return {q:`Calculate: ${a} × ${b} + ${c} × ${d}`,ru:`Вычислите: ${a} × ${b} + ${c} × ${d}`,o:four(String(v),[String((a*b+c)*d),String(a*(b+c)*d),String(a*b+c+d)],k=>String(v+k*2)),e:`Сначала умножение: ${a} × ${b} = ${a*b}, ${c} × ${d} = ${c*d}.|Потом сложение: ${a*b} + ${c*d} = ${v}.`,f:"B → E → D/M → A/S"};}],
 ["ma_num","m_stat",()=>{const n=R(4,5);const xs=Array.from({length:n},()=>R(12,40)/2);const s=xs.reduce((a,b)=>a+b,0);const m=s/n;
   return {q:`A worker logged ${xs.join(", ")} hours on ${n} days. What is the average per day?`,ru:`Работник отработал ${xs.join(", ")} ч за ${n} дн. Среднее в день?`,o:opts(m,[s,s/(n-1),m+1],"h"),e:`Сумма: ${xs.join(" + ")} = ${fmt(s)} h.|Делим на ${n}: ${fmt(s)} ÷ ${n} = ${fmt(m)} h.`,f:"Mean = сумма ÷ количество"};}],
 ["ma_frac","m_frac",()=>{const d=pick([4,8,16]);let a=R(1,4)*d+R(1,d-1),b=R(1,3)*d+R(1,d-1);const s=a+b;
   return {q:`Add: ${frac(a,d)} + ${frac(b,d)}`,ru:`Сложите: ${frac(a,d)} + ${frac(b,d)}`,o:four(frac(s,d),[frac(s,d*2),frac(s+d,d),frac(s-1,d)],k=>frac(s+k,d)),e:`Переводим в неправильные дроби со знаменателем ${d}: ${a}/${d} + ${b}/${d}.|Складываем числители: ${a} + ${b} = ${s} → ${s}/${d}.|Выделяем целое и сокращаем: ${frac(s,d)}.`,f:"Общий знаменатель, складываем числители"};}],
 ["ma_frac","m_frac",()=>{const d=pick([8,16]);let a=R(4,8)*d+R(1,d-1),b=R(1,3)*d+R(1,d-1);const s=a-b;
   return {q:`Subtract: ${frac(a,d)} − ${frac(b,d)}`,ru:`Вычтите: ${frac(a,d)} − ${frac(b,d)}`,o:four(frac(s,d),[frac(a+b,d),frac(s+d,d),frac(s-2,d)],k=>frac(s+k,d)),e:`В неправильные дроби: ${a}/${d} − ${b}/${d}.|${a} − ${b} = ${s} → ${s}/${d} = ${frac(s,d)}.`,f:"Общий знаменатель"};}],
 ["ma_frac","m_inch",()=>{const a=R(30,90),b=R(15,60);const s=a+b;
   return {q:`Add ${ftin(a)} and ${ftin(b)}.`,ru:`Сложите ${ftin(a)} и ${ftin(b)}.`,o:four(ftin(s),[`${Math.floor(a/12)+Math.floor(b/12)}' ${a%12+b%12}"`,ftin(s+12),ftin(s-1)],k=>ftin(s+k)),e:`Футы: ${Math.floor(a/12)} + ${Math.floor(b/12)} = ${Math.floor(a/12)+Math.floor(b/12)}'. Дюймы: ${a%12} + ${b%12} = ${a%12+b%12}".|${a%12+b%12>=12?`${a%12+b%12}" ≥ 12 → отнимаем 12 и добавляем 1 фут.|`:""}Ответ ${ftin(s)}.`,f:"1 ft = 12 in"};}],
 ["ma_frac","m_inch",()=>{const n=pick([1,3,5,7,9,11,13,15]);const dec=n/16;
   return {q:`Convert ${dec} in to the nearest 1/16 in.`,ru:`Переведите ${dec} in в шестнадцатые дюйма.`,o:four(frac(n,16),[frac(n+1,16),frac(n-1,16),frac(n,8)],k=>frac(n+k+1,16)),e:`Умножаем на 16: ${dec} × 16 = ${n}.|Ответ ${n}/16 in${gcd(n,16)>1?" = "+frac(n,16):""}.`,f:"десятичная × 16 = шестнадцатые"};}],
 ["ma_pct","m_pct",()=>{const p=pick([5,10,12,15,20,25,30,35,40]),w=pick([60,80,120,150,240,360,450,800]);const v=w*p/100;
   return {q:`What is ${p}% of $${w}?`,ru:`Сколько ${p}% от $${w}?`,o:four(money(v),[money(w*p),money(v/10),money(w-v)],k=>money(v+k*3)),e:`${p}% = ${p/100}.|${p/100} × ${w} = ${money(v)}.`,f:"Часть = целое × %"};}],
 ["ma_pct","m_pct",()=>{const p=pick([10,15,20,25,30]),c=pick([40,60,80,120,200,350]),up=Math.random()<0.5;const v=up?c*(1+p/100):c*(1-p/100);
   return {q:`An item costs $${c}. ${up?`It is marked up ${p}%. What is the selling price?`:`It is discounted ${p}%. What is the sale price?`}`,ru:`Товар стоит $${c}. ${up?`Наценка ${p}%. Цена продажи?`:`Скидка ${p}%. Цена со скидкой?`}`,o:four(money(v),[money(up?c*(1-p/100):c*(1+p/100)),money(c*p/100),money(c+p)],k=>money(v+k*2)),e:`${up?"Наценка":"Скидка"}: ${c} × ${p/100} = ${money(c*p/100)}.|${up?"Прибавляем":"Вычитаем"}: ${c} ${up?"+":"−"} ${fmt(c*p/100)} = ${money(v)}.`,f:up?"Цена × (1 + %)":"Цена × (1 − %)"};}],
 ["ma_pct","m_pct",()=>{const P=pick([500,1000,1500,2000,5000]),r=pick([2,3,4,5,6]),t=pick([2,3,4,5]);const I=P*r/100*t;
   return {q:`What is the simple interest on $${P} at ${r}% per year for ${t} years?`,ru:`Простые проценты на $${P} под ${r}% годовых за ${t} года/лет?`,o:four(money(I),[money(P+I),money(P*r/100),money(I*10)],k=>money(I+k*5)),e:`I = P × r × t.|${P} × ${r/100} × ${t} = ${money(I)}.`,f:"I = P × r × t"};}],
 ["ma_ratio","m_ratio",()=>{const r=[R(1,4),R(2,5),R(3,6)];const parts=r[0]+r[1]+r[2];const one=pick([10,20,25,50]);const tot=parts*one;const big=Math.max(...r)*one;
   return {q:`Divide $${tot} in the ratio ${r.join(" : ")}. What is the largest share?`,ru:`Разделите $${tot} в отношении ${r.join(" : ")}. Наибольшая доля?`,o:four("$"+big,["$"+Math.round(tot/3),"$"+(Math.min(...r)*one),"$"+(big+one)],k=>"$"+(big+k*one*2)),e:`Частей: ${r.join(" + ")} = ${parts}.|Одна часть: ${tot} ÷ ${parts} = $${one}.|Наибольшая: ${Math.max(...r)} × ${one} = $${big}.`,f:"Часть = сумма ÷ сумма частей"};}],
 ["ma_ratio","m_rate",()=>{const rate=pick([22,24.5,26,28,30.5,32,35]),ot=R(2,8);const pay=40*rate+ot*rate*1.5;
   return {q:`A worker earns $${rate.toFixed(2)}/h for 40 h plus ${ot} h of overtime at time and a half. What is the gross pay?`,ru:`Ставка $${rate.toFixed(2)}/ч: 40 ч обычных и ${ot} ч сверхурочных по полуторной ставке. Сколько до вычетов?`,o:four(money(pay),[money((40+ot)*rate),money((40+ot)*rate*1.5),money(40*rate+ot*rate*2)],k=>money(pay+k*10)),e:`Обычные: 40 × ${rate.toFixed(2)} = ${money(40*rate)}.|Сверхурочная ставка: ${rate.toFixed(2)} × 1.5 = ${money(rate*1.5)}; × ${ot} = ${money(ot*rate*1.5)}.|Итого: ${money(pay)}.`,f:"40 × ставка + OT × ставка × 1.5"};}],
 ["ma_alg","m_alg",()=>{const x=R(2,12),a=R(2,9),b=R(1,20);const c=a*x+b;
   return {q:`Solve: ${a}x + ${b} = ${c}`,ru:`Решите: ${a}x + ${b} = ${c}`,o:four("x = "+x,["x = "+fmt((c+b)/a),"x = "+(c-b),"x = "+fmt(c/a-b)],k=>"x = "+(x+k)),e:`Вычитаем ${b}: ${a}x = ${c-b}.|Делим на ${a}: x = ${x}.|Проверка: ${a} × ${x} + ${b} = ${c} ✓`,f:"x = (c − b) ÷ a"};}],
 ["ma_geo","g_area",()=>{const d=pick([4,6,8,10,12,14,20]);const A=3.14*(d/2)**2;
   return {q:`What is the area of a circle with a diameter of ${d} in? (π = 3.14)`,ru:`Площадь круга диаметром ${d} in?`,o:opts(A,[3.14*d*d,3.14*d,3.14*d/2],"in²"),e:`Радиус: ${d} ÷ 2 = ${d/2} in.|A = 3.14 × ${d/2}² = 3.14 × ${(d/2)**2} = ${fmt(A)} in².`,f:"A = π r²"};}],
 ["ma_geo","g_perim",()=>{const r=pick([2,3,5,7,10,15]);const C=2*3.14*r;
   return {q:`What is the circumference of a circle with a radius of ${r} m? (π = 3.14)`,ru:`Длина окружности радиусом ${r} m?`,o:opts(C,[3.14*r,3.14*r*r,4*3.14*r],"m"),e:`d = 2 × ${r} = ${2*r} m.|C = 3.14 × ${2*r} = ${fmt(C)} m.`,f:"C = π d"};}],
 ["ma_geo","g_vol",()=>{const L=pick([10,12,16,20,24]),W=pick([8,10,12]),t=pick([4,6,8]);const ft3=L*W*t/12,yd=ft3/27;
   return {q:`A slab is ${L} ft × ${W} ft × ${t} in thick. How many cubic yards of concrete? (1 yd³ = 27 ft³)`,ru:`Плита ${L} ft × ${W} ft толщиной ${t} in. Сколько кубических ярдов бетона?`,o:opts(yd,[L*W*t/27,ft3,ft3/9],"yd³"),e:`Толщина: ${t} in ÷ 12 = ${fmt(t/12)} ft.|V = ${L} × ${W} × ${fmt(t/12)} = ${fmt(ft3)} ft³.|÷ 27 = ${fmt(yd)} yd³.`,f:"V = L × W × H; 1 yd³ = 27 ft³"};}],
 ["ma_tri","g_pyth",()=>{const [a,b,c]=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);const k=pick([1,2,3]);
   return {q:`A right triangle has legs of ${a*k} ft and ${b*k} ft. How long is the hypotenuse?`,ru:`Катеты ${a*k} ft и ${b*k} ft. Длина гипотенузы?`,o:opts(c*k,[(a+b)*k,Math.abs(b-a)*k,(a*a+b*b)*k*k],"ft"),e:`c² = ${a*k}² + ${b*k}² = ${a*a*k*k} + ${b*b*k*k} = ${c*c*k*k}.|c = √${c*c*k*k} = ${c*k} ft.`,f:"c = √(a² + b²)"};}],
 ["ma_tri","g_angle",()=>{const a=R(25,80),b=R(25,80);const c=180-a-b;
   return {q:`Two angles of a triangle are ${a}° and ${b}°. What is the third angle?`,ru:`Два угла треугольника ${a}° и ${b}°. Третий?`,o:four(c+"°",[(a+b)+"°",(360-a-b)+"°",(90-Math.min(a,b))+"°"],k=>(c+k*5)+"°"),e:`Сумма углов 180°.|180 − (${a} + ${b}) = 180 − ${a+b} = ${c}°.`,f:"A + B + C = 180°"};}],
 /* millwright */
 ["mw_drive","gears",()=>{const n1=pick([1150,1750,3450]),d1=pick([3,4,5,6,8]),d2=pick([6,8,10,12,14,16]);const n2=n1*d1/d2;
   return {q:`A ${n1} rpm motor has a ${d1} in sheave belted to a ${d2} in sheave. What is the driven speed?`,ru:`Мотор ${n1} rpm, шкив ${d1} in, ремнём на шкив ${d2} in. Скорость ведомого?`,o:opts(n2,[n1*d2/d1,n1,n1-d2*10],"rpm"),e:`n₂ = n₁ × d₁ ÷ d₂.|${n1} × ${d1} ÷ ${d2} = ${fmt(n2)} rpm.`,f:"n₁ × d₁ = n₂ × d₂"};}],
 ["mw_drive","mw_belt",()=>{const s=pick([16,24,32,40,48,64]);
   return {q:`A V-belt span is ${s} in. At 1/64 in of deflection per inch of span, what is the correct deflection?`,ru:`Пролёт ремня ${s} in, прогиб 1/64 in на дюйм. Правильный прогиб?`,o:four(frac(s,64)+" in",[frac(s,32)+" in",frac(s,16)+" in",frac(s,128)+" in"],k=>frac(s+k*8,64)+" in"),e:`${s} × 1/64 = ${s}/64 = ${frac(s,64)} in.`,f:"Прогиб = span ÷ 64"};}],
 ["mw_fast","torque",()=>{const L=pick([12,15,18,24,30,36]),F=pick([40,50,60,75,80,100]);const T=F*L/12;
   return {q:`A ${F} lb force is applied at the end of a ${L} in wrench. What torque is produced in ft·lb?`,ru:`Сила ${F} lb на конце ключа ${L} in. Момент в ft·lb?`,o:opts(T,[F*L,F/L*12,F+L],"ft·lb"),e:`Плечо: ${L} ÷ 12 = ${fmt(L/12)} ft.|T = ${F} × ${fmt(L/12)} = ${fmt(T)} ft·lb.`,f:"T = F × r"};}],
 ["mw_fluid","mw_hyd",()=>{const D=pick([2,2.5,3,4,5,6]),P=pick([500,750,1000,1500,2000,2500]);const A=0.7854*D*D,F=P*A;
   return {q:`A hydraulic cylinder with a ${D} in bore operates at ${P} psi. What is the extending force? (A = 0.7854 × D²)`,ru:`Гидроцилиндр ${D} in, давление ${P} psi. Сила выдвижения?`,o:opts(F,[P*3.14*D*D,P*D,P*0.7854*D],"lb"),e:`A = 0.7854 × ${D}² = 0.7854 × ${D*D} = ${fmt(A)} in².|F = ${P} × ${fmt(A)} = ${fmt(F)} lb.`,f:"F = P × A"};}],
 ["mw_rig","mw_rig",()=>{const W=pick([1000,2000,3000,4000,6000]);const [ang,k]=pick([[60,1.155],[45,1.414],[30,2.000]]);const T=W/2*k;
   return {q:`A ${W} lb load hangs from a 2-leg sling at ${ang}° to the horizontal. Tension in each leg? (factor ${k.toFixed(3)})`,ru:`Груз ${W} lb на 2 ветвях под ${ang}° к горизонту. Нагрузка на ветвь? (коэфф. ${k.toFixed(3)})`,o:opts(T,[W/2,W*k,W/2/k],"lb"),e:`${W} ÷ 2 = ${W/2} lb.|× ${k.toFixed(3)} = ${fmt(T)} lb.`,f:"Ветвь = вес ÷ n × коэфф."};}],
 ["mw_meas","mw_meas",()=>{const big=R(0,9),small=R(0,3),th=R(0,24);const v=big*0.1+small*0.025+th*0.001;
   return {q:`An inch micrometer shows the "${big}" line plus ${small} small division${small===1?"":"s"} on the sleeve, and ${th} on the thimble. What is the reading?`,ru:`Микрометр: на гильзе «${big}» и ещё ${small} мал. деления, барабан ${th}. Показание?`,o:four(v.toFixed(3)+" in",[(big*0.1+small*0.01+th*0.001).toFixed(3)+" in",(big*0.1+th*0.001).toFixed(3)+" in",(big*0.1+small*0.025+th*0.01).toFixed(3)+" in"],k=>(v+k*0.005).toFixed(3)+" in"),e:`${big} × 0.100 = ${(big*0.1).toFixed(3)}.|${small} × 0.025 = ${(small*0.025).toFixed(3)}.|${th} × 0.001 = ${(th*0.001).toFixed(3)}.|Сумма: ${v.toFixed(3)} in.`,f:"0.100 + 0.025 + 0.001"};}],
 ["mw_bear","mw_bear",()=>{const s=pick(["62","63","60"]),c=R(4,20);const bore=c*5;const cc=String(c).padStart(2,"0");
   return {q:`What is the bore of a ${s}${cc} ball bearing?`,ru:`Внутренний диаметр подшипника ${s}${cc}?`,o:opts(bore,[c,c*2,bore+5],"mm"),e:`Последние две цифры: ${cc}.|${c} × 5 = ${bore} mm.`,f:"Bore = 2 цифры × 5"};}]
];
MG.forEach(([t,r,fn])=>{ const g=[t,()=>Object.assign(fn(),{r})]; g.deep=false; GENS.push(g); });

/* ---------- стили ---------- */
document.head.insertAdjacentHTML("beforeend",`<style>
.secs{display:flex;gap:6px;flex-wrap:wrap}
.sec{font:600 15px var(--f-body);border:1.5px solid var(--line);background:var(--panel);color:var(--ink);padding:10px 16px;border-radius:9px;cursor:pointer;min-height:44px}
.sec[aria-pressed="true"]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}
.sec small{font-weight:500;opacity:.75;margin-left:4px}
.ort{display:block;font:italic 400 14px var(--f-body);color:var(--muted);margin-top:2px}
.ort[hidden]{display:none}
.ghost.on{border-style:solid;border-color:var(--wire);color:var(--wire)}
.ghost.rb{border-color:var(--accent);color:var(--ink)}
.steps{margin:0;padding-left:22px;display:flex;flex-direction:column;gap:4px}
.sol{display:flex;flex-direction:column;gap:6px}
.sol h3,.rule h3{font:600 16px var(--f-body);margin:0}
.rule{background:var(--chip);border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:8px;border-left:4px solid var(--accent)}
.rule[hidden]{display:none}
.rule .en{font-weight:500;color:var(--muted)}
.rule p{margin:0}
.rule .fl{display:flex;flex-direction:column;gap:3px;font-family:var(--f-mono);font-size:14px;color:var(--wire);background:var(--panel);border-radius:8px;padding:10px 12px;overflow-x:auto}
.rule ol{margin:0;padding-left:22px}
.rule .tr{color:var(--bad)}
.words{display:flex;flex-wrap:wrap;gap:6px}
.words span{background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:3px 10px;font-size:13px}
.words b{font-weight:600}
.ref{display:flex;flex-direction:column;gap:8px}
.ref details{background:var(--panel);border:1px solid var(--line);border-radius:10px}
.ref summary{cursor:pointer;padding:12px 14px;font-weight:600;min-height:44px}
.ref details .rule{margin:0 10px 10px}
.ref h3{font:500 18px var(--f-display);margin:8px 0 0}
.bi .ru-t{display:none}.bi.ru .ru-t{display:block}.bi.ru .en-t{display:none}
.bi > .tl{align-self:flex-start}
.rule h4{font:600 13px var(--f-body);text-transform:none;color:var(--accent);margin:6px 0 0}
.rule .en-t,.rule .ru-t{flex-direction:column;gap:8px}.rule .en-t{display:flex}.rule.ru .ru-t{display:flex}
.rule ul{margin:0;padding-left:20px}
.wex{background:var(--panel);border-radius:8px;padding:10px 12px}
.wex ol{margin:6px 0 0;padding-left:22px}
.tipx{background:var(--panel);border-radius:8px;padding:8px 12px}
.steps li{margin-bottom:2px}
</style>`);

/* ---------- состояние раздела ---------- */
let sec = store.get("e5_sec","all"); if(sec!=="all" && !SECT[sec]) sec="all";
const secKeys = ()=> sec==="all" ? Object.keys(TOPICS) : SECT[sec].k;
const secOf = t => Object.keys(SECT).find(s=>SECT[s].k.includes(t));
if(store.get("e5sci_topics_v",1)<3){ topics=new Set(Object.keys(TOPICS)); store.set("e5sci_topics_v",3); store.set("e5sci_topics",[...topics]); }
topics = new Set([...topics].filter(k=>secKeys().includes(k))); if(!topics.size) topics=new Set(secKeys());

const esc = s => String(s);
const RU_LETTERS = "АБВГ";
function ruleHTML(key, open){
  const r = RULES[key]; if(!r) return "";
  return `<div class="rule"${open?"":" hidden"} data-rule="${key}">
   <h3>📘 Правило: ${r.t} <span class="en">· ${r.en}</span></h3>
   <p>${r.s}</p>
   <div class="fl">${r.f.map(x=>`<span>${x}</span>`).join("")}</div>
   <b>Как решать</b><ol>${r.st.map(x=>`<li>${x}</li>`).join("")}</ol>
   ${r.ex?`<p><b>Пример:</b> ${r.ex}</p>`:""}
   ${r.tr?`<p class="tr"><b>Ловушка:</b> ${r.tr}</p>`:""}
   ${r.w&&r.w.length?`<div class="words">${r.w.map(([e,ru])=>`<span><b>${e}</b> — ${ru}</span>`).join("")}</div>`:""}
  </div>`;
}
window.ruleHTML = ruleHTML;
const LBL={en:{idea:"Key idea",f:"Formulas",st:"Step by step",ex:"Worked examples",ex1:"Example",mi:"Common mistakes",tip:"Memory tip",w:"Words"},
           ru:{idea:"Суть",f:"Формулы",st:"Как решать по шагам",ex:"Разобранные примеры",ex1:"Пример",mi:"Частые ошибки",tip:"Как запомнить",w:"Слова"}};
function rulePart(R,L,cls){
  const r=R[L], b=LBL[L];
  return `<div class="${cls}">
   <h3>📘 ${L==="en"?"Rule":"Правило"}: ${r.t}</h3>
   <h4>${b.idea}</h4>${r.p.map(x=>`<p>${x}</p>`).join("")}
   <h4>${b.f}</h4><div class="fl">${R.f.map(x=>`<span>${x}</span>`).join("")}</div>
   <h4>${b.st}</h4><ol>${r.st.map(x=>`<li>${x}</li>`).join("")}</ol>
   <h4>${b.ex}</h4>${r.ex.map((e,i)=>`<div class="wex"><b>${b.ex1} ${i+1}. ${e[0]}</b><ol>${e.slice(1).map(x=>`<li>${x}</li>`).join("")}</ol></div>`).join("")}
   <h4>${b.mi}</h4><ul class="tr">${r.mi.map(x=>`<li>${x}</li>`).join("")}</ul>
   ${r.tip?`<p class="tipx"><b>${b.tip}:</b> ${r.tip}</p>`:""}
  </div>`;
}
function rule2HTML(key, open){
  const R = window.RULES2 && RULES2[key]; if(!R) return ruleHTML(key,open);
  return `<div class="rule bi"${open?"":" hidden"} data-rule="${key}">
    <button class="ghost tl" type="button">Перевод на русский</button>
    ${rulePart(R,"en","en-t")}${rulePart(R,"ru","ru-t")}
    <h4>Words · Слова</h4><div class="words">${R.w.map(([e,ru])=>`<span><b>${e}</b> — ${ru}</span>`).join("")}</div>
  </div>`;
}
function bindLang(root){
  root.querySelectorAll(".bi > .tl").forEach(b=>{ if(b.dataset.bound) return; b.dataset.bound=1;
    b.onclick=()=>{ const bi=b.parentElement; const ru=bi.classList.toggle("ru"); b.textContent=ru?"Show English":"Перевод на русский"; b.classList.toggle("on",ru); };});
}
function ruleTitle(k){ const R=window.RULES2&&RULES2[k]; return R? [R.en.t,R.ru.t] : [RULES[k].en,RULES[k].t]; }

/* ---------- переопределяем отрисовку ---------- */
renderChips = function(){
  let sb=$("secs");
  if(!sb){ sb=document.createElement("div"); sb.id="secs"; sb.className="secs"; sb.setAttribute("role","group"); sb.setAttribute("aria-label","Раздел"); $("chips").before(sb); }
  const cnt = keys => BANK.filter((x,i)=>keys.includes(x[0]) && inLevel(i)).length;
  const secBtns=[["all","Всё",Object.keys(TOPICS)],...Object.entries(SECT).map(([k,v])=>[k,v.n,v.k])];
  sb.innerHTML = secBtns.map(([k,n,keys])=>`<button class="sec" data-s="${k}" aria-pressed="${sec===k}">${n}<small>${cnt(keys)}</small></button>`).join("");
  sb.querySelectorAll(".sec").forEach(b=>b.onclick=()=>{ sec=b.dataset.s; store.set("e5_sec",sec); topics=new Set(secKeys()); afterTopic(); });
  const box=$("chips"); box.innerHTML=""; const keys=secKeys(); const allOn = keys.every(k=>topics.has(k));
  const all=document.createElement("button"); all.className="chip"; all.textContent="Все темы"; all.setAttribute("aria-pressed", allOn);
  all.onclick=()=>{topics=new Set(keys); afterTopic()}; box.appendChild(all);
  for(const k of keys){
    const b=document.createElement("button"); b.className="chip"; b.textContent=TOPICS[k];
    b.setAttribute("aria-pressed", !allOn && topics.has(k));
    b.onclick=()=>{ if(allOn) topics=new Set([k]); else if(topics.has(k)){topics.delete(k); if(!topics.size) topics=new Set(keys);} else topics.add(k); afterTopic(); };
    box.appendChild(b);
  }
  renderGauges();
};

makeQuestion = function(){
  if(mode==="gen"){
    const pool=GENS.filter(g=>topics.has(g[0]) && (lvl==="all"||!g.deep)); if(!pool.length) return null;
    const G=pick(pool); const g=G[1](); const correct=g.o[0];
    const rule = g.r || ruleFor(G[0], g.q, g.f);
    const pairs = shuffle(g.o.map(o=>({o,ru:OPT_RU[o]||""})));
    return {id:null,t:G[0],q:g.q,ru:g.ru,o:pairs.map(p=>p.o),oru:pairs.map(p=>p.ru),correct,e:g.e||"",f:g.f,rule,sol:g.sol||null,gen:true,deep:G.deep};
  }
  if(!queue.length) return null;
  const id=queue.shift(); const it=BANK[id]; const [t,q,ru,o,a,e,f]=it;
  const oru = it[8] || o.map(x=>OPT_RU[x]||"");
  const pairs = shuffle(o.map((x,i)=>({o:x,ru:oru[i]||""})));
  return {id,t,q,ru,o:pairs.map(p=>p.o),oru:pairs.map(p=>p.ru),correct:o[a],e,f,rule:it[7]||ruleFor(t,q,f),deep:isDeep(id)};
};

next = function(){
  current=makeQuestion(); answered=false; const card=$("card"); card.innerHTML="";
  if(!current){
    const msg = mode==="wrong" ? "Ошибок по выбранным темам нет. Решайте «Банк задач» — неверные ответы попадут сюда." :
                mode==="gen" ? "Для выбранных тем нет генератора задач. Выберите «Все темы»." :
                "Вы прошли все задачи по выбранным темам. Нажмите, чтобы начать заново.";
    const p=document.createElement("p"); p.className="empty"; p.textContent=msg; card.appendChild(p);
    if(mode==="bank"){const b=document.createElement("button"); b.className="next"; b.style.alignSelf="center"; b.textContent="Начать заново"; b.onclick=()=>{buildQueue();next()}; card.appendChild(b);}
    return;
  }
  const left = mode==="gen" ? "новые числа каждый раз" : `осталось ${queue.length}`;
  const sname = SECT[secOf(current.t)]?.n || "";
  card.insertAdjacentHTML("beforeend",`<div class="meta"><span class="tag">${sname} · ${TOPICS[current.t]}${current.deep?' · <span class="deepTag">углублённо</span>':''}</span><span>${left}</span></div>`);
  const q=document.createElement("p"); q.className="q"; q.innerHTML=current.q; card.appendChild(q);
  const ru=document.createElement("p"); ru.className="ru"; ru.textContent=current.ru; ru.hidden=true; card.appendChild(ru);
  const box=document.createElement("div"); box.className="opts"; card.appendChild(box);
  current.o.forEach((o,i)=>{
    const b=document.createElement("button"); b.className="opt"; b.id="opt"+i;
    const tr = current.oru[i] && current.oru[i]!==o ? `<span class="ort" hidden>${current.oru[i]}</span>` : "";
    b.innerHTML=`<span class="l">${"ABCD"[i]}</span><span>${o}${tr}</span>`;
    b.onclick=()=>answer(i,b); box.appendChild(b);
  });
  const tools=document.createElement("div"); tools.className="tools"; card.appendChild(tools);
  const tr=document.createElement("button"); tr.className="ghost"; tr.textContent="Перевод на русский";
  tr.onclick=()=>{ const on=ru.hidden; ru.hidden=!on; card.querySelectorAll(".ort").forEach(s=>s.hidden=!on); tr.classList.toggle("on",on); };
  tools.appendChild(tr);
  if(current.f){ const h=document.createElement("button"); h.className="ghost"; h.textContent="Подсказка: формула";
    const hint=document.createElement("div"); hint.className="hint"; hint.id="hintBox"; hint.innerHTML=current.f; hint.hidden=true;
    h.onclick=()=>{hint.hidden=!hint.hidden; h.classList.toggle("on",!hint.hidden)}; tools.appendChild(h); card.appendChild(hint); }
  if(current.rule && RULES[current.rule]){
    const rb=document.createElement("button"); rb.className="ghost rb"; rb.id="ruleBtn"; rb.textContent="📘 Правило";
    tools.appendChild(rb);
    card.insertAdjacentHTML("beforeend", rule2HTML(current.rule,false)); bindLang(card);
    const panel=card.querySelector(".rule");
    rb.onclick=()=>{ panel.hidden=!panel.hidden; rb.textContent = panel.hidden?"📘 Правило":"Скрыть правило"; rb.classList.toggle("on",!panel.hidden); };
  }
};

answer = function(i,btn){
  if(answered) return; answered=true;
  const ok = current.o[i]===current.correct;
  const btns=[...document.querySelectorAll(".opt")];
  btns.forEach((b,j)=>{b.disabled=true; if(current.o[j]===current.correct) b.classList.add("ok");});
  if(!ok) btn.classList.add("bad");
  session.n++; if(ok){session.c++;session.streak++;} else session.streak=0;
  const s=stats[current.t]||{c:0,n:0}; s.n++; if(ok) s.c++; stats[current.t]=s; store.set("e5sci_stats",stats);
  if(current.id!==null){ if(ok && mode==="wrong") wrong.delete(current.id); if(!ok) wrong.add(current.id); store.set("e5sci_wrong",[...wrong]); }
  const card=$("card");
  const S = current.id!==null && window.SOL && SOL[current.id] ? SOL[current.id] : (current.sol||null);
  const steps = String(current.e).split("|").map(x=>x.trim()).filter(Boolean);
  const ol = a => `<ol class="steps">${a.map(x=>`<li>${x}</li>`).join("")}</ol>`;
  const solBody = S ? `<div class="sol bi"><button class="ghost tl" type="button">Перевод на русский</button>
      <div class="en-t"><h3>How to solve it</h3>${ol(S[0])}</div><div class="ru-t"><h3>Как решается</h3>${ol(S[1])}</div>
      ${current.f?`<p class="fx">${current.f}</p>`:""}</div>`
    : `<div class="sol"><h3>Как решается</h3>${steps.length>1?ol(steps):`<p>${steps[0]||""}</p>`}${current.f?`<p class="fx">${current.f}</p>`:""}</div>`;
  const ex=document.createElement("div"); ex.className="expl";
  ex.innerHTML=`<div class="verdict ${ok?"ok":"bad"}">${ok?"Correct · Верно":"Wrong · Неверно — correct answer: "+current.correct}</div>${solBody}`;
  card.appendChild(ex); bindLang(ex);
  // правило — сразу открытым, под решением
  const panel=card.querySelector(".rule");
  if(panel){ ex.appendChild(panel); panel.hidden=false; const rb=$("ruleBtn"); if(rb){rb.textContent="Скрыть правило"; rb.classList.add("on");} }
  const hb=$("hintBox"); if(hb) hb.hidden=true;
  const n=document.createElement("button"); n.className="next"; n.id="nextBtn"; n.textContent="Следующая задача"; n.onclick=()=>{next(); $("card").scrollIntoView({block:"start",behavior:"smooth"});}; card.appendChild(n);
  renderReadout(); renderGauges();
};

renderGauges = function(){
  const g=$("gauges"); g.innerHTML="";
  for(const k of secKeys()){
    const name=TOPICS[k];
    const s=stats[k]||{c:0,n:0}; const pct=s.n?Math.round(s.c/s.n*100):0;
    const total=BANK.filter((x,i)=>x[0]===k && inLevel(i)).length;
    g.insertAdjacentHTML("beforeend",`<div class="g"><span class="n">${name}</span><span class="bar"><i style="width:${pct}%"></i></span>
      <span class="s">${s.n?`${pct}% · ${s.c}/${s.n} верно`:`ещё не решали · ${total} задач`}</span></div>`);
  }
};

/* ---------- справочник правил ---------- */
function renderRef(){
  const box=$("ruleRef"); if(!box) return;
  box.innerHTML = Object.entries(RULE_SECT).map(([s,keys])=>`<h3>${SECT[s].n}</h3>`+keys.filter(k=>RULES[k]).map(k=>{const [en,ru]=ruleTitle(k);return `<details><summary>${en} <span style="color:var(--muted);font-weight:500">· ${ru}</span></summary>${rule2HTML(k,true)}</details>`}).join("")).join("");
  bindLang(box);
}

const _setLevel=setLevel; setLevel=v=>{_setLevel(v); renderChips();};
renderChips(); buildQueue(); next(); renderReadout(); renderGauges(); renderRef();
}
