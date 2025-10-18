document.addEventListener('DOMContentLoaded', () => {
    // --- Movie Database ---
    const movies = [
        // NOTE: Genre ต้องเป็น String ที่มีหมวดหมู่คั่นด้วยคอมม่า
        {
            id: 'm01',
            title: 'สัปเหร่อ',
            year: '2023',
            genre: 'สยองขวัญ, ดราม่า, ตลก',
            rating: '8.5 / 10',
            description: 'เรื่องราวของเจิด หนุ่มสัปเหร่อที่ต้องเผชิญหน้ากับความตายและความเชื่อท้องถิ่น ผสมผสานความสยองขวัญและดราม่าได้อย่างลงตัว',
            synopsis: 'เรื่องราวที่เกิดขึ้นในหมู่บ้านโนนคูณในจักรวาลไทบ้าน เล่าถึงชีวิต เจิด เด็กหนุ่มวัย 25 ปีที่เรียนจบกฎหมาย 7-8 ปี มีพ่อทำอาชีพ สัปเหร่อ เขาหวังจะไปสอบเป็นทนายหรือปลัดอำเภอ แต่ต้องมาช่วยพ่อเป็นสัปเหร่อ เพราะพ่อป่วยจนต้องมาช่วยทำงานแทน ทั้งที่กลัวผีมาก',
            actors: ['ชาติชาย ชินศรี', 'นฤพล ใยอิ้ม', 'สุธิดา บัวติก'],
            posterImg: 'https://placehold.co/500x750/1a202c/FFFFFF?text=สัปเหร่อ',
            backdropImg: 'https://placehold.co/1920x1080/1a202c/FFFFFF?text=สัปเหร่อ+Backdrop',
            trailerId: '10y5w06dhlA' // YouTube Video ID
        },
        {
            id: 'm02',
            title: 'Oppenheimer',
            year: '2023',
            genre: 'ชีวประวัติ, ดราม่า, ประวัติศาสตร์',
            rating: '9.0 / 10',
            description: 'ภาพยนตร์ชีวประวัติของ เจ. รอเบิร์ต ออปเพนไฮเมอร์ บิดาแห่งระเบิดปรมาณู ผลงานกำกับชิ้นเอกของคริสโตเฟอร์ โนแลน',
            synopsis: 'เรื่องราวของนักฟิสิกส์ชาวอเมริกัน เจ. รอเบิร์ต ออปเพนไฮเมอร์ ผู้อำนวยการห้องปฏิบัติการสร้างระเบิดปรมาณู ระหว่างโครงการแมนฮัตตันในช่วงสงครามโลกครั้งที่สอง และผลกระทบที่ตามมาทั้งในชีวิตส่วนตัวและในประวัติศาสตร์โลก',
            actors: ['คิลเลียน เมอร์ฟี', 'เอมิลี บลันต์', 'แมตต์ เดมอน', 'รอเบิร์ต ดาวนีย์ จูเนียร์'],
            posterImg: 'https://placehold.co/500x750/1a202c/FFFFFF?text=Oppenheimer',
            backdropImg: 'https://placehold.co/1920x1080/1a202c/FFFFFF?text=Oppenheimer+Backdrop',
            trailerId: 'uYPbbksJxIg'
        },
        {
            id: 'm03',
            title: 'Spirited Away',
            year: '2001',
            genre: 'อนิเมชั่น, แฟนตาซี, ผจญภัย',
            rating: '9.5 / 10',
            description: 'การผจญภัยของจิฮิโระในดินแดนแห่งวิญญาณ อนิเมชั่นระดับตำนานจากสตูดิโอจิบลิที่ครองใจคนทั่วโลก',
            synopsis: 'จิฮิโระ เด็กหญิงวัย 10 ขวบ ได้หลงเข้าไปในโลกของวิญญาณและเทพเจ้าโดยบังเอิญ พ่อแม่ของเธอถูกสาปให้กลายเป็นหมู เธอจึงต้องทำงานในโรงอาบน้ำของแม่มดเพื่อหาทางช่วยพ่อแม่และกลับสู่โลกมนุษย์',
            actors: ['รุมิ ฮิอิรางิ', 'มิยุ อิริโนะ', 'มาริ นัตสึกิ'],
            posterImg: 'https://placehold.co/500x750/1a202c/FFFFFF?text=Spirited+Away',
            backdropImg: 'https://placehold.co/1920x1080/1a202c/FFFFFF?text=Spirited+Away+Backdrop',
            trailerId: 'ByXuk9QqQkk'
        },
        {
            id: 'm04',
            title: 'Inception',
            year: '2010',
            genre: 'แอ็คชั่น, ไซไฟ, ระทึกขวัญ',
            rating: '9.3 / 10',
            description: 'ทีมผู้เชี่ยวชาญด้านการจารกรรมความคิด ที่ต้องเข้าไปในจิตใต้สำนึกของเป้าหมายเพื่อปลูกฝังความคิดบางอย่าง',
            synopsis: 'ดอม คอบบ์ คือสุดยอดจารชนความคิดที่สามารถขโมยความลับจากจิตใต้สำนึกของคนอื่นได้ แต่ภารกิจสุดท้ายของเขากลับยากยิ่งกว่า คือการปลูกฝังความคิดลงไปในใจเป้าหมาย ซึ่งเป็นภารกิจที่แทบเป็นไปไม่ได้',
            actors: ['ลีโอนาร์โด ดิแคพรีโอ', 'โจเซฟ กอร์ดอน-เลวิตต์', 'เอลเลียต เพจ'],
            posterImg: 'https://placehold.co/500x750/1a202c/FFFFFF?text=Inception',
            backdropImg: 'https://placehold.co/1920x1080/1a202c/FFFFFF?text=Inception+Backdrop',
            trailerId: 'YoHD9XEInc0'
        },
        // --- NEW MOVIES AND ANIME ADDED BELOW ---
        {
            id: 'm05',
            title: 'Your Name (Kimi no Na wa)',
            year: '2016',
            genre: 'อนิเมชั่น, แฟนตาซี, โรแมนติก',
            rating: '9.1 / 10',
            description: 'เมื่อเด็กชายและเด็กสาวต่างที่อยู่ สลับร่างกันโดยไม่รู้ตัว พวกเขาจึงต้องหาทางมาเจอกันในโลกที่กำลังจะเปลี่ยนไป',
            synopsis: 'มิตสึฮะ เด็กสาวมัธยมปลายในชนบท และทาคิ เด็กหนุ่มมัธยมปลายในโตเกียว สลับร่างกันอย่างลึกลับ พวกเขาเริ่มสื่อสารกันผ่านบันทึกและข้อความ จนกระทั่งพวกเขารู้ว่าพวกเขาต้องร่วมมือกันเพื่อป้องกันภัยพิบัติที่จะเกิดขึ้น',
            actors: ['ริวโนะสุเกะ คามิกิ', 'โมเนะ คามิชิราอิชิ'],
            posterImg: 'https://placehold.co/500x750/1a202c/FFFFFF?text=Your+Name',
            backdropImg: 'https://placehold.co/1920x1080/1a202c/FFFFFF?text=Your+Name+Backdrop',
            trailerId: '3KR8_kD6tTo'
        },
        {
            id: 'm06',
            title: 'Parasite',
            year: '2019',
            genre: 'ดราม่า, ตลก, ระทึกขวัญ',
            rating: '9.2 / 10',
            description: 'เรื่องราวของสองครอบครัวที่แตกต่างกันสุดขั้ว ที่มาบรรจบกันด้วยแผนการอันซับซ้อน นำไปสู่โศกนาฏกรรม',
            synopsis: 'ครอบครัวคิมซึ่งมีฐานะยากจน เริ่มแทรกซึมเข้าไปทำงานในบ้านของครอบครัวพัคผู้มั่งคั่งทีละคน แต่ความลับและความเข้าใจผิดที่เกิดขึ้นในบ้านหรูหลังนั้น นำมาซึ่งความวุ่นวายที่เกินกว่าที่ใครจะคาดคิด',
            actors: ['ซงคังโฮ', 'ชเวอูชิก', 'พัคโซดัม', 'จางฮเยจิน'],
            posterImg: 'https://placehold.co/500x750/1a202c/FFFFFF?text=Parasite',
            backdropImg: 'https://placehold.co/1920x1080/1a202c/FFFFFF?text=Parasite+Backdrop',
            trailerId: '5xHw2rYF37A'
        },
        {
            id: 'm07',
            title: 'The Dark Knight',
            year: '2008',
            genre: 'แอ็คชั่น, ซูเปอร์ฮีโร่, ระทึกขวัญ',
            rating: '9.4 / 10',
            description: 'แบทแมนต้องเผชิญหน้ากับวายร้ายที่ก่อความวุ่นวายอย่างโจ๊กเกอร์ ที่ต้องการพิสูจน์ว่าทุกคนสามารถถูกทำลายได้',
            synopsis: 'แบทแมนร่วมกับผู้หมวดกอร์ดอนและอัยการฮาร์วีย์ เดนต์ พยายามกวาดล้างอาชญากรรมในก็อธแธม แต่เมื่อโจ๊กเกอร์ปรากฏตัว เขานำพาความโกลาหลมาสู่เมือง และผลักดันแบทแมนให้ข้ามขีดจำกัดด้านศีลธรรม',
            actors: ['คริสเตียน เบล', 'ฮีธ เลดเจอร์', 'แอรอน เอ็คฮาร์ต'],
            posterImg: 'https://placehold.co/500x750/1a202c/FFFFFF?text=The+Dark+Knight',
            backdropImg: 'https://placehold.co/1920x1080/1a202c/FFFFFF?text=The+Dark+Knight+Backdrop',
            trailerId: 'EXeP9u7Q1o4'
        },
        {
            id: 'm08',
            title: 'ไบค์แมน 2',
            year: '2019',
            genre: 'ตลก, โรแมนติก',
            rating: '7.8 / 10',
            description: 'เรื่องราวภาคต่อของ "ศักรินทร์" ที่ต้องกลับมาเผชิญหน้ากับความวุ่นวายของชีวิตและความรักอีกครั้ง',
            synopsis: 'ศักรินทร์ยังคงทำงานเป็นวินมอเตอร์ไซค์โดยที่แม่ยังเข้าใจผิดว่าเขาทำงานธนาคาร เมื่อความจริงเริ่มเปิดเผยพร้อมกับเรื่องราวความรักที่ไม่ลงตัว เขาจึงต้องหาทางแก้ปัญหาทุกอย่างให้ได้',
            actors: ['พีช-พชร จิราธิวัฒน์', 'ฝน-ศนันธฉัตร ธนพัฒน์พิศาล'],
            posterImg: 'https://placehold.co/500x750/1a202c/FFFFFF?text=Bikeman+2',
            backdropImg: 'https://placehold.co/1920x1080/1a202c/FFFFFF?text=Bikeman+2+Backdrop',
            trailerId: 'B-jM1u_v5aA'
        },
        // --- 10 MOVIES ADDED ---
        {
            id: 'm09',
            title: 'Bad Genius (ฉลาดเกมส์โกง)',
            year: '2017',
            genre: 'ระทึกขวัญ, ตลก, อาชญากรรม',
            rating: '9.0 / 10',
            description: 'เรื่องราวของเด็กนักเรียนอัจฉริยะที่ใช้ความสามารถของเธอในการโกงข้อสอบระดับชาติเพื่อหาเงิน',
            synopsis: 'ลิน นักเรียนทุนอัจฉริยะ คิดค้นวิธีโกงข้อสอบรูปแบบใหม่เพื่อช่วยเพื่อนๆ ที่มีฐานะร่ำรวยให้สอบผ่าน จนกลายเป็นธุรกิจใต้ดินขนาดใหญ่ที่ต้องเสี่ยงกับเดิมพันที่สูงขึ้นเรื่อยๆ',
            actors: ['ชุติมณฑน์ จึงเจริญสุขยิ่ง', 'อิษยา ฮอสุวรรณ', 'ธีรดนย์ ศุภพันธุ์ภิญโญ'],
            posterImg: 'https://placehold.co/500x750/333333/FFFFFF?text=Bad+Genius',
            backdropImg: 'https://placehold.co/1920x1080/333333/FFFFFF?text=Bad+Genius+Backdrop',
            trailerId: 'k17f9208H-c'
        },
        {
            id: 'm10',
            title: 'Avatar: The Way of Water',
            year: '2022',
            genre: 'ไซไฟ, ผจญภัย, แอ็คชั่น',
            rating: '8.8 / 10',
            description: 'ภาคต่อที่พาผู้ชมกลับสู่ดาวแพนดอร่าเพื่อสำรวจท้องทะเลอันยิ่งใหญ่และการต่อสู้เพื่อความอยู่รอดของครอบครัวซัลลี่',
            synopsis: 'เจค ซัลลี่ อาศัยอยู่กับครอบครัวใหม่ของเขาบนดาวแพนดอร่า เมื่อภัยคุกคามที่คุ้นเคยกลับมาทวงสิ่งที่จากไป เจคต้องทำงานร่วมกับเนย์ทีรีและกองทัพนาวีเพื่อปกป้องครอบครัวและบ้านของพวกเขา',
            actors: ['แซม เวิร์ธธิงตัน', 'โซอี ซัลดานา', 'ซิกอร์นีย์ วีเวอร์'],
            posterImg: 'https://placehold.co/500x750/007FFF/FFFFFF?text=Avatar+2',
            backdropImg: 'https://placehold.co/1920x1080/007FFF/FFFFFF?text=Avatar+2+Backdrop',
            trailerId: 'a8GxRjL2E4A'
        },
        {
            id: 'm11',
            title: 'Demon Slayer: Mugen Train',
            year: '2020',
            genre: 'อนิเมชั่น, แอ็คชั่น, แฟนตาซี',
            rating: '9.0 / 10',
            description: 'ทันจิโร่และผองเพื่อนร่วมเดินทางไปกับเสาหลักเพลิง เรนโงคุ เพื่อปฏิบัติภารกิจบนรถไฟไร้ขีดจำกัด',
            synopsis: 'ทันจิโร่, เนซึโกะ, เซนอิทซึ และอิโนะสุเกะ ได้เข้าร่วมกับ เรนโงคุ เคียวจูโร่ เสาหลักเพลิง เพื่อสืบสวนคดีปีศาจบนรถไฟมุเก็น ที่มีผู้คนหายสาบสูญไปกว่าสี่สิบคน',
            actors: ['นัตสึกิ ฮานาเอะ', 'อาคาริ คิโต้', 'ฮิโระ ชิโมโนะ'],
            posterImg: 'https://placehold.co/500x750/FF4500/FFFFFF?text=Demon+Slayer+Movie',
            backdropImg: 'https://placehold.co/1920x1080/FF4500/FFFFFF?text=Demon+Slayer+Backdrop',
            trailerId: 'HP0p48gWv_U'
        },
        {
            id: 'm12',
            title: 'The Godfather',
            year: '1972',
            genre: 'อาชญากรรม, ดราม่า',
            rating: '9.8 / 10',
            description: 'มหากาพย์ของตระกูลมาเฟียชาวอิตาลี-อเมริกัน คอร์เลโอเน่ และการสืบทอดอำนาจจากพ่อสู่ลูก',
            synopsis: 'เรื่องราวที่ติดตามชีวิตของตระกูลคอร์เลโอเน่ ภายใต้การนำของ วีโต คอร์เลโอเน่ หัวหน้าแก๊งมาเฟียที่ทรงอิทธิพล ไมเคิล ลูกชายคนเล็กต้องเข้ามาพัวพันกับธุรกิจครอบครัวอย่างไม่เต็มใจ หลังจากการพยายามลอบสังหารพ่อของเขา',
            actors: ['มาร์ลอน แบรนโด', 'อัล ปาชิโน', 'เจมส์ แคนน์'],
            posterImg: 'https://placehold.co/500x750/000000/B8860B?text=The+Godfather',
            backdropImg: 'https://placehold.co/1920x1080/000000/B8860B?text=The+Godfather+Backdrop',
            trailerId: 'sY1S34973zU'
        },
        {
            id: 'm13',
            title: 'The Matrix',
            year: '1999',
            genre: 'ไซไฟ, แอ็คชั่น',
            rating: '9.2 / 10',
            description: 'นีโอ แฮ็กเกอร์หนุ่ม ค้นพบความจริงว่าโลกที่เขาอยู่เป็นเพียงภาพลวงตาที่สร้างโดยเครื่องจักร',
            synopsis: 'โธมัส แอนเดอร์สัน หรือที่รู้จักกันในนาม นีโอ ได้รับการติดต่อจาก มอร์เฟียส และ ตรินิตี้ ซึ่งเปิดเผยว่ามนุษยชาติถูกจับเป็นทาสในโลกเสมือนจริงที่เรียกว่า เดอะ เมทริกซ์ และเขาคือผู้ที่ถูกเลือกมาปลดปล่อยพวกเขา',
            actors: ['คีอานู รีฟส์', 'ลอเรนซ์ ฟิชเบิร์น', 'แคร์รี-แอน มอสส์'],
            posterImg: 'https://placehold.co/500x750/00FF00/000000?text=The+Matrix',
            backdropImg: 'https://placehold.co/1920x1080/00FF00/000000?text=The+Matrix+Backdrop',
            trailerId: 'vKQi3bBA1y8'
        },
        {
            id: 'm14',
            title: 'Pulp Fiction',
            year: '1994',
            genre: 'อาชญากรรม, ดราม่า',
            rating: '9.1 / 10',
            description: 'เรื่องราวของอาชญากรหลายกลุ่มที่เกี่ยวพันกันอย่างซับซ้อนในเมืองลอสแอนเจลิส ด้วยบทสนทนาที่คมคายและโครงเรื่องที่จัดวางอย่างมีศิลปะ',
            synopsis: 'การเล่าเรื่องที่ตัดสลับไปมาระหว่างชีวิตของนักฆ่าสองคน, ภรรยาของเจ้าพ่อ, นักมวยที่กำลังหลบหนี, และคู่รักที่คิดจะปล้นร้านอาหาร เหตุการณ์ทั้งหมดเชื่อมโยงกันด้วยความรุนแรงและอารมณ์ขันแบบตลกร้าย',
            actors: ['จอห์น ทราโวลตา', 'อูม่า เธอร์แมน', 'ซามูเอล แอล. แจ็คสัน'],
            posterImg: 'https://placehold.co/500x750/8B0000/FFFFFF?text=Pulp+Fiction',
            backdropImg: 'https://placehold.co/1920x1080/8B0000/FFFFFF?text=Pulp+Fiction+Backdrop',
            trailerId: 's75r6n12W3U'
        },
        {
            id: 'm15',
            title: 'Doctor Strange in the Multiverse of Madness',
            year: '2022',
            genre: 'ซูเปอร์ฮีโร่, แอ็คชั่น, แฟนตาซี',
            rating: '7.5 / 10',
            description: 'ดร. สตีเฟน สเตรนจ์ ต้องเผชิญหน้ากับความบ้าคลั่งของมัลติเวิร์ส และภัยคุกคามใหม่จากอีกมิติ',
            synopsis: 'ดร. สตีเฟน สเตรนจ์ ต้องเดินทางข้ามมัลติเวิร์สเพื่อปกป้อง อเมริกา ชาเวซ ผู้มีความสามารถในการเดินทางข้ามจักรวาลจากแม่มดที่มีพลังมหาศาล',
            actors: ['เบเนดิกต์ คัมเบอร์แบตช์', 'เอลิซาเบธ โอลเซ่น', 'โซชิทล์ โกเมซ'],
            posterImg: 'https://placehold.co/500x750/6A5ACD/FFFFFF?text=Doctor+Strange+2',
            backdropImg: 'https://placehold.co/1920x1080/6A5ACD/FFFFFF?text=Doctor+Strange+2+Backdrop',
            trailerId: 'aWzlQ2N6qqg'
        },
        {
            id: 'm16',
            title: 'A Quiet Place',
            year: '2018',
            genre: 'สยองขวัญ, ไซไฟ, ระทึกขวัญ',
            rating: '8.0 / 10',
            description: 'ครอบครัวหนึ่งต้องใช้ชีวิตอย่างเงียบสงบที่สุดเพื่อหลีกเลี่ยงการถูกล่าโดยสิ่งมีชีวิตลึกลับที่ตอบสนองต่อเสียง',
            synopsis: 'ในโลกที่ถูกรุกรานโดยสิ่งมีชีวิตที่ถูกดึงดูดด้วยเสียง ครอบครัวแอ็บบอตต์ต้องใช้ภาษามือและเดินเท้าเปล่าเพื่ออยู่รอด แต่การกำเนิดของลูกคนใหม่ทำให้ความเงียบสงบที่เปราะบางของพวกเขาต้องตกอยู่ในอันตราย',
            actors: ['เอมิลี บลันต์', 'จอห์น คราซินสกี้', 'มิลลิเซนต์ ซิมมอนด์ส'],
            posterImg: 'https://placehold.co/500x750/36454F/FFFFFF?text=A+Quiet+Place',
            backdropImg: 'https://placehold.co/1920x1080/36454F/FFFFFF?text=A+Quiet+Place+Backdrop',
            trailerId: 'WR7cc789wU0'
        },
        {
            id: 'm17',
            title: 'Interstellar',
            year: '2014',
            genre: 'ไซไฟ, ผจญภัย, ดราม่า',
            rating: '9.3 / 10',
            description: 'นักบินอวกาศกลุ่มหนึ่งเดินทางผ่านรูหนอนเพื่อค้นหาดาวเคราะห์ที่สามารถเป็นบ้านใหม่ของมนุษยชาติได้',
            synopsis: 'เมื่อโลกกำลังจะถึงจุดจบ คูเปอร์ อดีตนักบิน ต้องนำทีมภารกิจสุดท้ายเพื่อค้นหาดาวเคราะห์ดวงใหม่เพื่อเป็นที่พักพิงของมนุษย์ การเดินทางที่ต้องผ่านกาลเวลาและมิติ ทำให้เขาต้องแลกมาด้วยความสัมพันธ์กับลูกสาว',
            actors: ['แมทธิว แม็คคอนาเฮย์', 'แอนน์ แฮททาเวย์', 'เจสสิกา แชสเตน'],
            posterImg: 'https://placehold.co/500x750/191970/FFFFFF?text=Interstellar',
            backdropImg: 'https://placehold.co/1920x1080/191970/FFFFFF?text=Interstellar+Backdrop',
            trailerId: 'zSWdZVtXT7E'
        },
        {
            id: 'm18',
            title: 'Extraction 2',
            year: '2023',
            genre: 'แอ็คชั่น, ระทึกขวัญ',
            rating: '7.8 / 10',
            description: 'ไทเลอร์ เรค นักรบรับจ้างผู้รอดชีวิตจากภารกิจที่แล้ว กลับมาพร้อมกับภารกิจอันตรายยิ่งกว่าเดิม',
            synopsis: 'หลังจากรอดชีวิตจากการบาดเจ็บอย่างหนัก ไทเลอร์ เรค กลับมาพร้อมกับภารกิจใหม่ในการช่วยครอบครัวของอาชญากรชาวจอร์เจียจากเรือนจำที่โหดร้ายที่สุดแห่งหนึ่งในโลก',
            actors: ['คริส เฮมส์เวิร์ธ', 'โกลชิฟเตห์ ฟาราฮานี', 'อาดัม เบสซา'],
            posterImg: 'https://placehold.co/500x750/800000/FFFFFF?text=Extraction+2',
            backdropImg: 'https://placehold.co/1920x1080/800000/FFFFFF?text=Extraction+2+Backdrop',
            trailerId: 'Y2Qf07J9b1c'
        },
        {
            id: 'm19',
            title: 'The Shawshank Redemption',
            year: '1994',
            genre: 'ดราม่า, อาชญากรรม',
            rating: '9.9 / 10',
            description: 'เรื่องราวของนายธนาคารที่ถูกตัดสินจำคุกตลอดชีวิตจากคดีฆาตกรรมภรรยาและชู้รัก แม้จะยืนยันว่าบริสุทธิ์ เขากลับใช้เวลา 20 ปีในคุกเพื่อหาทางหลบหนี',
            synopsis: 'แอนดี้ ดูเฟรน เข้าสู่เรือนจำชอว์แชงค์ ซึ่งเขาต้องเผชิญกับความรุนแรงและการทุจริต เขาผูกมิตรกับเรด และใช้ความรู้ด้านการเงินของเขาช่วยเจ้าหน้าที่คุก ซึ่งนำไปสู่แผนการหลบหนีอันชาญฉลาด',
            actors: ['ทิม ร็อบบินส์', 'มอร์แกน ฟรีแมน'],
            posterImg: 'https://placehold.co/500x750/192A56/FFFFFF?text=Shawshank',
            backdropImg: 'https://placehold.co/1920x1080/192A56/FFFFFF?text=Shawshank+Backdrop',
            trailerId: '6hB3S9bIaco'
        },
        {
            id: 'm20',
            title: 'พี่มาก..พระโขนง',
            year: '2013',
            genre: 'ตลก, สยองขวัญ, โรแมนติก',
            rating: '8.2 / 10',
            description: 'มิติใหม่ของตำนานแม่นาคพระโขนง เมื่อพี่มากกลับจากสงครามพร้อมเพื่อนๆ และไม่รู้ว่าภรรยาของเขาเป็นผี',
            synopsis: 'มากกลับจากสงครามพร้อมเพื่อนทหารสี่คนและตั้งใจกลับมาอยู่กับภรรยาคือ นาค และลูกชาย แต่เพื่อนๆ ของเขาเริ่มสงสัยว่า นาค อาจจะไม่ใช่มนุษย์ และพวกเขาต้องหาทางพิสูจน์ความจริงโดยไม่ให้มากรู้ตัว',
            actors: ['มาริโอ้ เมาเร่อ', 'ดาวิกา โฮร์เน่'],
            posterImg: 'https://placehold.co/500x750/9932CC/FFFFFF?text=Pee+Mak',
            backdropImg: 'https://placehold.co/1920x1080/9932CC/FFFFFF?text=Pee+Mak+Backdrop',
            trailerId: '9nJb-w0kG9U'
        },
        {
            id: 'm21',
            title: 'Attack on Titan: The Final Chapters (Part 2)',
            year: '2023',
            genre: 'อนิเมชั่น, แอ็คชั่น, แฟนตาซี',
            rating: '9.6 / 10',
            description: 'บทสรุปอันยิ่งใหญ่ของเรื่องราวไททัน เมื่อเอเรน เยเกอร์ นำทัพไททันถล่มโลก และพันธมิตรที่เหลืออยู่ต้องหาทางหยุดยั้งเขา',
            synopsis: 'การต่อสู้ครั้งสุดท้ายเพื่อความอยู่รอดของมนุษยชาติ เมื่อเอเรนใช้พลังของไททันบรรพบุรุษเพื่อทำลายโลก การรวมตัวกันของเพื่อนเก่าและศัตรูเพื่อหยุดยั้งแผนการสังหารหมู่ครั้งนี้',
            actors: ['ยูกิ คาจิ', 'มารินะ อิโนะอุเอะ'],
            posterImg: 'https://placehold.co/500x750/666666/FFD700?text=AoT+Final',
            backdropImg: 'https://placehold.co/1920x1080/666666/FFD700?text=AoT+Backdrop',
            trailerId: 'rc0dYlF5BZA'
        },
        {
            id: 'm22',
            title: 'La La Land',
            year: '2016',
            genre: 'เพลง, ดราม่า, โรแมนติก',
            rating: '8.4 / 10',
            description: 'เรื่องราวความรักระหว่างนักเปียโนแจ๊สกับนักแสดงสาวผู้ทะเยอทะยานในลอสแอนเจลิส พร้อมดนตรีและการเต้นรำที่น่าประทับใจ',
            synopsis: 'เซบาสเตียน นักดนตรีแจ๊ส กับ มีอา นักแสดงสาวที่ใฝ่ฝัน ต่างตกหลุมรักกันในขณะที่พยายามไล่ตามความฝันของตนเองในเมืองแห่งดวงดาว ภาพยนตร์เรื่องนี้สำรวจความสุขและความเจ็บปวดของการไล่ตามความฝันควบคู่ไปกับความรัก',
            actors: ['ไรอัน กอสลิ่ง', 'เอ็มม่า สโตน'],
            posterImg: 'https://placehold.co/500x750/FFC0CB/000000?text=La+La+Land',
            backdropImg: 'https://placehold.co/1920x1080/FFC0CB/000000?text=La+La+Land+Backdrop',
            trailerId: '0PDuC1jI-n8'
        },
        {
            id: 'm23',
            title: 'Joker',
            year: '2019',
            genre: 'อาชญากรรม, ดราม่า, ระทึกขวัญ',
            rating: '8.9 / 10',
            description: 'เรื่องราวต้นกำเนิดของวายร้ายในตำนานของก็อธแธม อาร์เธอร์ เฟล็ก ผู้ซึ่งการถูกสังคมทอดทิ้งได้เปลี่ยนเขาให้กลายเป็นโจ๊กเกอร์',
            synopsis: 'อาร์เธอร์ เฟล็ก นักแสดงตลกที่ล้มเหลวและมีปัญหาทางจิต ต้องเผชิญกับการถูกเหยียดหยามและความรุนแรงในสังคม จนกระทั่งเขาตัดสินใจที่จะยอมรับความบ้าคลั่งของตนเอง และกลายเป็นสัญลักษณ์แห่งความวุ่นวาย',
            actors: ['วาคีน ฟีนิกซ์', 'โรเบิร์ต เดอ นิโร'],
            posterImg: 'https://placehold.co/500x750/9400D3/FFFFFF?text=Joker',
            backdropImg: 'https://placehold.co/1920x1080/9400D3/FFFFFF?text=Joker+Backdrop',
            trailerId: 'z2YkL93_6f0'
        },
        {
            id: 'm24',
            title: 'Train to Busan (ด่วนนรกซอมบี้คลั่ง)',
            year: '2016',
            genre: 'แอ็คชั่น, สยองขวัญ, ระทึกขวัญ',
            rating: '8.5 / 10',
            description: 'ผู้โดยสารกลุ่มหนึ่งต้องต่อสู้เพื่อเอาชีวิตรอดจากซอมบี้ที่ระบาดบนรถไฟความเร็วสูงจากโซลไปยังปูซาน',
            synopsis: 'ซอก-อู นักธุรกิจที่บ้างานพาลูกสาวเดินทางไปหาแม่ที่ปูซาน แต่การระบาดของซอมบี้ได้แพร่กระจายอย่างรวดเร็วบนรถไฟ ทำให้พวกเขาและผู้รอดชีวิตคนอื่นๆ ต้องร่วมมือกันเพื่อเอาตัวรอดจนถึงจุดหมายปลายทาง',
            actors: ['กงยู', 'จองยูมี', 'มาดงซอก'],
            posterImg: 'https://placehold.co/500x750/FF0000/FFFFFF?text=Train+to+Busan',
            backdropImg: 'https://placehold.co/1920x1080/FF0000/FFFFFF?text=Train+to+Busan+Backdrop',
            trailerId: '12S4jN577lA'
        },
        {
            id: 'm25',
            title: 'Avengers: Endgame',
            year: '2019',
            genre: 'ซูเปอร์ฮีโร่, แอ็คชั่น, ไซไฟ',
            rating: '9.0 / 10',
            description: 'เหล่าอเวนเจอร์สที่เหลืออยู่ต้องรวมตัวกันเพื่อวางแผนครั้งสุดท้ายเพื่อย้อนกลับการกระทำของธานอส และคืนชีวิตให้กับเพื่อนที่สูญหาย',
            synopsis: 'หลังเหตุการณ์ Thano’s Snap ได้ทำลายล้างครึ่งหนึ่งของจักรวาล เหล่าฮีโร่จึงออกเดินทางข้ามเวลาเพื่อรวบรวม Infinity Stones และแก้ไขความเสียหายที่เกิดขึ้น นำไปสู่การต่อสู้ครั้งยิ่งใหญ่ที่สุดในประวัติศาสตร์',
            actors: ['โรเบิร์ต ดาวนีย์ จูเนียร์', 'คริส อีแวนส์', 'คริส เฮมส์เวิร์ธ', 'สการ์เลตต์ โจแฮนสัน'],
            posterImg: 'https://placehold.co/500x750/000080/FFFFFF?text=Endgame',
            backdropImg: 'https://placehold.co/1920x1080/000080/FFFFFF?text=Endgame+Backdrop',
            trailerId: 'TcMBFSGVi1c'
        },
        {
            id: 'm26',
            title: 'Titanic',
            year: '1997',
            genre: 'โรแมนติก, ดราม่า, ประวัติศาสตร์',
            rating: '8.8 / 10',
            description: 'เรื่องราวความรักอันเป็นตำนานของหนุ่มสาวต่างฐานะที่เกิดขึ้นบนเรือไททานิค ในการเดินทางครั้งแรกและครั้งสุดท้าย',
            synopsis: 'แจ็ค ดอว์สัน ศิลปินหนุ่มยากจน และ โรส เดวิตต์ บูเคเตอร์ หญิงสาวชั้นสูง ได้ตกหลุมรักกันอย่างลึกซึ้งบนเรือไททานิคที่หรูหรา แต่ความรักของพวกเขาต้องเผชิญกับบททดสอบครั้งใหญ่เมื่อเรือชนภูเขาน้ำแข็ง',
            actors: ['ลีโอนาร์โด ดิแคพรีโอ', 'เคท วินสเล็ต'],
            posterImg: 'https://placehold.co/500x750/00BFFF/FFFFFF?text=Titanic',
            backdropImg: 'https://placehold.co/1920x1080/00BFFF/FFFFFF?text=Titanic+Backdrop',
            trailerId: '2e-eJg0T23E'
        },
        {
            id: 'm27',
            title: 'The Lord of the Rings: The Fellowship of the Ring',
            year: '2001',
            genre: 'แฟนตาซี, ผจญภัย, แอ็คชั่น',
            rating: '9.2 / 10',
            description: 'เรื่องราวของโฟรโด้ แบ๊กกิ้นส์ ที่ได้รับภารกิจในการทำลายแหวนวงเดียวที่มีพลังอำนาจมหาศาล เพื่อปกป้องโลกมิดเดิลเอิร์ธ',
            synopsis: 'โฟรโด้ ฮอบบิทหนุ่ม ต้องออกเดินทางพร้อมกับเพื่อนร่วมทางเก้าคนในนาม คณะพันธมิตรแห่งแหวน เพื่อนำแหวนแห่งอำนาจไปยังเมาท์ดูมเพื่อทำลายมัน ก่อนที่จอมมารซอรอนจะสามารถครอบครองแหวนได้สำเร็จ',
            actors: ['เอไลจาห์ วูด', 'เอียน แมคเคลเลน', 'วิกโก มอร์เทนเซน'],
            posterImg: 'https://placehold.co/500x750/8B4513/FFFFFF?text=LotR+1',
            backdropImg: 'https://placehold.co/1920x1080/8B4513/FFFFFF?text=LotR+1+Backdrop',
            trailerId: 'V75dMMIW2B4'
        },
        {
            id: 'm28',
            title: 'John Wick: Chapter 4',
            year: '2023',
            genre: 'แอ็คชั่น, ระทึกขวัญ, อาชญากรรม',
            rating: '8.8 / 10',
            description: 'จอห์น วิค ต้องเผชิญหน้ากับศัตรูที่ทรงพลังที่สุดและต่อสู้ในสงครามที่ไม่มีวันสิ้นสุดกับ High Table ทั่วโลก',
            synopsis: 'จอห์น วิค ต้องต่อสู้กับ High Table โดยมีราคาค่าหัวที่สูงขึ้นเรื่อยๆ ทำให้เขาต้องเผชิญหน้ากับนักฆ่าที่เก่งกาจที่สุดจากทุกมุมโลก การเดินทางของเขาพาเขาไปที่นิวยอร์ก ปารีส โอซาก้า และเบอร์ลิน เพื่ออิสรภาพครั้งสุดท้าย',
            actors: ['คีอานู รีฟส์', 'ดอนนี่ เยน', 'บิล สการ์สการ์ด'],
            posterImg: 'https://placehold.co/500x750/36454F/FFD700?text=John+Wick+4',
            backdropImg: 'https://placehold.co/1920x1080/36454F/FFD700?text=John+Wick+4+Backdrop',
            trailerId: 'yjF9t2yq9n8'
        },
        {
            id: 'm29',
            title: 'เสียงใส ใจสื่อถึงกัน (A Silent Voice)',
            year: '2016',
            genre: 'อนิเมชั่น, ดราม่า, โรแมนติก',
            rating: '8.9 / 10',
            description: 'การไถ่บาปของเด็กหนุ่มที่เคยกลั่นแกล้งเด็กหญิงหูหนวกในอดีต และการพยายามเชื่อมต่อกันอีกครั้งเมื่อพวกเขาเติบโตขึ้น',
            synopsis: 'อิชิดะ โชยะ พยายามแก้ไขความผิดในอดีตที่เคยทำกับ นิชิมิยะ โชโกะ เด็กสาวหูหนวกสมัยประถม ซึ่งส่งผลกระทบต่อชีวิตของทั้งคู่ ภาพยนตร์สำรวจประเด็นเรื่องการสื่อสาร การยอมรับ และการให้อภัย',
            actors: ['มิยุ อิริโนะ', 'ซาโอริ ฮายามิ'],
            posterImg: 'https://placehold.co/500x750/87CEEB/000000?text=A+Silent+Voice',
            backdropImg: 'https://placehold.co/1920x1080/87CEEB/000000?text=A+Silent+Voice+Backdrop',
            trailerId: 'P5sO4Wv-pT0'
        },
        {
            id: 'm30',
            title: 'ฤดูฝัน ฉันมีเธอ (Weathering with You)',
            year: '2019',
            genre: 'อนิเมชั่น, แฟนตาซี, โรแมนติก',
            rating: '8.6 / 10',
            description: 'จากผู้กำกับ Your Name สู่เรื่องราวของเด็กหนุ่มที่หนีมาโตเกียว และพบกับหญิงสาวที่สามารถหยุดฝนได้ด้วยพลังพิเศษ',
            synopsis: 'โฮดากะ โมริชิมะ หนีจากบ้านไปใช้ชีวิตในโตเกียวที่ฝนตกไม่หยุด เขาได้พบกับ ฮินะ อามาโนะ ซึ่งมีพลังทำให้ท้องฟ้าแจ่มใสได้ แต่การใช้พลังนั้นต้องแลกมาด้วยความเสียสละอันใหญ่หลวง',
            actors: ['โคทาโร่ ไดโกะ', 'นานะ โมริ'],
            posterImg: 'https://placehold.co/500x750/4682B4/FFFFFF?text=Weathering+with+You',
            backdropImg: 'https://placehold.co/1920x1080/4682B4/FFFFFF?text=Weathering+with+You+Backdrop',
            trailerId: 'gG6L-J14g8M'
        },
        {
            id: 'm31',
            title: 'มหาเวทย์ผนึกมาร 0 (Jujutsu Kaisen 0)',
            year: '2021',
            genre: 'อนิเมชั่น, แอ็คชั่น, เหนือธรรมชาติ',
            rating: '8.8 / 10',
            description: 'เรื่องราวพรีเควลของซีรีส์ Jujutsu Kaisen ที่เผยที่มาของ ยูตะ โอคคตซึ และคำสาปวิญญาณแค้นระดับพิเศษ',
            synopsis: 'ยูตะ โอคคตซึ ถูกตามหลอนโดยวิญญาณแค้นของเพื่อนสมัยเด็กของเขา ทำให้เขาถูกพามาโรงเรียนไสยเวทเพื่อเรียนรู้การควบคุมพลังมหาศาลนี้ และเผชิญหน้ากับเกะโท สุงุรุ ผู้ใช้คุณไสย์ชั่วร้าย',
            actors: ['เมงุมิ โองาตะ', 'คานะ ฮานาซาวะ'],
            posterImg: 'https://placehold.co/500x750/708090/FFD700?text=Jujutsu+Kaisen+0',
            backdropImg: 'https://placehold.co/1920x1080/708090/FFD700?text=Jujutsu+Kaisen+0+Backdrop',
            trailerId: 'V9Q-lR9w1dI'
        },
        {
            id: 'm32',
            title: 'สุสานหิ่งห้อย (Grave of the Fireflies)',
            year: '1988',
            genre: 'อนิเมชั่น, สงคราม, ดราม่า',
            rating: '9.0 / 10',
            description: 'ภาพยนตร์ที่สะเทือนอารมณ์และน่าเศร้าที่สุดเรื่องหนึ่งของสตูดิโอจิบลิ เกี่ยวกับความพยายามเอาชีวิตรอดของสองพี่น้องในช่วงสงครามโลก',
            synopsis: 'เซตะ และเซ็ตสึโกะ สองพี่น้องต้องพยายามเอาชีวิตรอดด้วยตัวเองหลังจากที่แม่เสียชีวิตจากการทิ้งระเบิดในสงครามโลกครั้งที่สอง เรื่องราวแสดงให้เห็นความโหดร้ายของสงครามและสายใยของความเป็นพี่น้อง',
            actors: ['อากิมิ ชิโนบุ', 'โยชิโกะ ชิโนฮาระ'],
            posterImg: 'https://placehold.co/500x750/5F9EA0/FFFFFF?text=Grave+of+Fireflies',
            backdropImg: 'https://placehold.co/1920x1080/5F9EA0/FFFFFF?text=Grave+of+Fireflies+Backdrop',
            trailerId: 'Zv-Bv5r_p3M'
        },
        {
            id: 'm33',
            title: 'วันพีซ ฟิล์ม: เรด (One Piece Film: Red)',
            year: '2022',
            genre: 'อนิเมชั่น, ผจญภัย, แอ็คชั่น',
            rating: '8.5 / 10',
            description: 'ลูฟี่และกลุ่มหมวกฟางเข้าร่วมคอนเสิร์ตของอูตะ ลูกสาวของแชงค์ นักร้องชื่อดังระดับโลก ที่จะนำไปสู่การเปิดเผยความลับที่สั่นสะเทือนโลก',
            synopsis: 'อูตะ นักร้องชื่อดังผู้เป็นที่รักของคนทั่วโลก จัดคอนเสิร์ตใหญ่บนเกาะแห่งดนตรี เธอเป็นเพื่อนสมัยเด็กและลูกสาวของแชงค์ (ผมแดง) จักรพรรดิโจรสลัด แต่แผนการของเธอที่จะนำสันติสุขมาสู่โลกกลับซ่อนความอันตรายไว้',
            actors: ['มายูมิ ทานากะ', 'คัตสึฮิซะ โฮกิ', 'คาโอริ นาซึกะ'],
            posterImg: 'https://placehold.co/500x750/DC143C/FFFFFF?text=One+Piece+Red',
            backdropImg: 'https://placehold.co/1920x1080/DC143C/FFFFFF?text=One+Piece+Red+Backdrop',
            trailerId: 'W_vM29X04yA'
        },
        {
            id: 'm34',
            title: 'เด็กชายกับนกกระสา (The Boy and the Heron)',
            year: '2023',
            genre: 'อนิเมชั่น, แฟนตาซี, ผจญภัย',
            rating: '8.7 / 10',
            description: 'ผลงานล่าสุดของฮายาโอะ มิยาซากิ เล่าถึงเด็กชายที่ต้องเผชิญกับความสูญเสียในโลกใหม่ และถูกนำทางโดยนกกระสาพูดได้เข้าสู่ดินแดนมหัศจรรย์',
            synopsis: 'มาฮิโตะ เด็กชายวัย 12 ปี ย้ายไปอยู่ในชนบทหลังการเสียชีวิตของแม่ เขาได้พบกับนกกระสาประหลาดที่นำพาเขาเข้าสู่หอคอยร้าง และโลกแฟนตาซีเพื่อค้นหาแม่ของเขาอีกครั้ง',
            actors: ['โซมะ ซานโตกิ', 'มาซากิ ซูดะ'],
            posterImg: 'https://placehold.co/500x750/1C2833/90EE90?text=The+Boy+and+the+Heron',
            backdropImg: 'https://placehold.co/1920x1080/1C2833/90EE90?text=The+Boy+and+the+Heron+Backdrop',
            trailerId: 'DgC1tYl9QvU'
        },
        {
            id: 'm35',
            title: 'ยามซากุระร่วงโรย (5 Centimeters Per Second)',
            year: '2007',
            genre: 'อนิเมชั่น, โรแมนติก, ชีวิต',
            rating: '8.3 / 10',
            description: 'ภาพยนตร์ 3 ตอนจบที่สำรวจความสัมพันธ์และความห่างไกลระหว่าง ทาคากิ และ อาคาริ ตั้งแต่วัยเด็กจนถึงวัยผู้ใหญ่ ผลงานกำกับของ มาโกโตะ ชินไค',
            synopsis: 'เรื่องราวความรักอันบริสุทธิ์ของ ทาคากิ และ อาคาริ ที่ต้องแยกจากกันด้วยระยะทาง แม้จะพยายามติดต่อกัน แต่ระยะทางและกาลเวลาก็เข้ามามีบทบาทในการเปลี่ยนแปลงชีวิตและความรู้สึกของพวกเขา',
            actors: ['ฮิโรชิ มิซึฮาชิ', 'ซาโตมิ ฮานามูระ'],
            posterImg: 'https://placehold.co/500x750/FFB6C1/000000?text=5+Centimeters',
            backdropImg: 'https://placehold.co/1920x1080/FFB6C1/000000?text=5+Centimeters+Backdrop',
            trailerId: 'C7QjT56S92I'
        }
        
    ];

    // --- DOM Elements ---
    const mainPage = document.getElementById('main-page');
    const detailsPage = document.getElementById('movie-details-page');
    const moviesGrid = document.getElementById('movies-grid');
    const sectionTitle = document.getElementById('section-title'); 
    const genreButtonsContainer = document.getElementById('genre-buttons'); 
    const randomizeBtn = document.getElementById('randomize-btn');
    const randomizeBtnHero = document.getElementById('randomize-btn-hero');
    const modal = document.getElementById('movie-modal');
    const modalContent = modal.querySelector('div');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalImg = document.getElementById('modal-movie-img');
    const modalTitle = document.getElementById('modal-movie-title');
    const modalDesc = document.getElementById('modal-movie-desc');
    const modalRating = document.getElementById('modal-movie-rating');
    const modalLink = document.getElementById('modal-movie-link');

    // --- Functions for Page Rendering and Navigation ---
    
    /**
     * Renders movie cards based on the provided movie list.
     * @param {Array} movieList - Array of movie objects to display.
     */
    const renderMovieCards = (movieList) => {
        moviesGrid.innerHTML = ''; // Clear existing cards

        if (movieList.length === 0) {
            moviesGrid.innerHTML = '<p class="text-xl text-gray-400 col-span-full text-center py-10">ไม่พบหนังในหมวดหมู่นี้</p>';
            return;
        }

        movieList.forEach(movie => {
            const card = document.createElement('div');
            card.className = 'movie-card bg-gray-800 rounded-lg overflow-hidden shadow-lg';
            card.innerHTML = `
                <img src="${movie.posterImg}" onerror="this.onerror=null; this.src='https://placehold.co/500x750/000000/FFFFFF?text=Poster+Not+Found';" alt="โปสเตอร์หนัง ${movie.title}" class="w-full h-auto object-cover">
                <div class="p-6">
                    <h3 class="text-xl font-bold mb-2 text-white">${movie.title}</h3>
                    <p class="text-gray-400 text-sm mb-4 line-clamp-3">${movie.description}</p>
                    <div class="flex items-center justify-between">
                        <div class="text-amber-400">
                            <i class="fas fa-star"></i>
                            <span class="font-semibold ml-1">${movie.rating}</span>
                        </div>
                        <button class="details-btn bg-gray-700 text-white px-4 py-2 rounded-full text-sm hover:bg-amber-500 hover:text-gray-900 font-semibold transition duration-300" data-movie-id="${movie.id}">ดูรายละเอียด</button>
                    </div>
                </div>
            `;
            moviesGrid.appendChild(card);
        });
    };

    /**
     * Filters and displays movies based on the selected genre.
     * @param {string} genre - The genre to filter by (or 'all').
     */
    const filterMovies = (genre) => {
        // 1. Filter the movie list
        // ตรวจสอบว่า string ของหมวดหมู่ (movie.genre) มีหมวดหมู่ที่ถูกเลือก (genre) อยู่หรือไม่
        const filteredList = genre === 'all'
            ? movies
            : movies.filter(movie => movie.genre.includes(genre)); 

        // 2. Update the section title
        sectionTitle.textContent = genre === 'all' ? 'หนังทั้งหมด' : `หนังหมวดหมู่: ${genre}`;

        // 3. Render the filtered list
        renderMovieCards(filteredList);

        // 4. Update active button styling
        document.querySelectorAll('.genre-btn').forEach(btn => {
            btn.classList.remove('active-genre');
        });
        // ใช้ document.querySelector เพื่อเลือกปุ่มที่ตรงกับ data-genre ที่ถูกเลือก
        const activeBtn = document.querySelector(`.genre-btn[data-genre="${genre}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active-genre');
        }
    };


    const renderDetailsPage = (movieId) => {
        const movie = movies.find(m => m.id === movieId);
        if (!movie) return;

        const actorsHtml = movie.actors.map(actor => `<span class="bg-gray-700 text-gray-300 text-sm font-medium mr-2 mb-2 px-3 py-1 rounded-full">${actor}</span>`).join('');

        detailsPage.innerHTML = `
            <section class="backdrop-img" style="background-image: linear-gradient(to top, rgba(17, 24, 39, 1) 20%, rgba(17, 24, 39, 0.7)), url('${movie.backdropImg}')">
                <div class="container mx-auto px-6 py-12 md:py-20">
                    <div class="md:flex gap-8 items-end">
                        <div class="md:w-1/3 text-center md:text-left mb-8 md:mb-0">
                            <img src="${movie.posterImg}" onerror="this.onerror=null; this.src='https://placehold.co/500x750/000000/FFFFFF?text=Poster+Not+Found';" alt="โปสเตอร์ ${movie.title}" class="rounded-lg shadow-2xl mx-auto w-64">
                        </div>
                        <div class="md:w-2/3 text-white">
                            <h1 class="text-4xl md:text-5xl font-bold">${movie.title} <span class="font-light text-gray-400">(${movie.year})</span></h1>
                            <p class="text-amber-400 font-semibold mt-2">${movie.genre}</p>
                            <div class="text-2xl text-amber-400 my-4">
                                <i class="fas fa-star"></i>
                                <span class="font-bold ml-1">${movie.rating}</span>
                            </div>
                            <h2 class="text-2xl font-semibold mt-8 mb-2">เรื่องย่อ</h2>
                            <p class="text-gray-300 leading-relaxed">${movie.synopsis}</p>
                        </div>
                    </div>
                </div>
            </section>
            <section class="bg-gray-900 py-12">
                <div class="container mx-auto px-6">
                    <div class="lg:flex gap-12">
                        <div class="lg:w-2/3 mb-8 lg:mb-0">
                            <h2 class="text-2xl font-semibold mb-4 text-white">ตัวอย่างหนัง</h2>
                            <!-- ใช้ class video-responsive จาก style.css -->
                            <div class="video-responsive rounded-lg overflow-hidden">
                                <iframe id="trailer-iframe" src="https://www.youtube.com/embed/${movie.trailerId}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                            </div>
                        </div>
                        <div class="lg:w-1/3">
                            <h2 class="text-2xl font-semibold mb-4 text-white">นักแสดงนำ</h2>
                            <div class="flex flex-wrap gap-2">${actorsHtml}</div>
                        </div>
                    </div>
                    <div class="text-center mt-12">
                        <!-- ปุ่ม "กลับไปหน้าหลัก" -->
                        <button id="back-to-main-btn" class="bg-amber-500 text-gray-900 font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition duration-300 shadow-xl">
                            <i class="fas fa-arrow-left mr-2"></i>กลับไปหน้าหลัก
                        </button>
                    </div>
                </div>
            </section>
        `;
        
        // Attach listener immediately after content is rendered
        document.getElementById('back-to-main-btn').addEventListener('click', showMainPage);
    };

    const showDetailsPage = (movieId) => {
        renderDetailsPage(movieId);
        mainPage.classList.add('hidden');
        detailsPage.classList.remove('hidden');
        window.scrollTo(0, 0);
    };

    const showMainPage = () => {
        // Stop YouTube video from playing in background
        const iframe = detailsPage.querySelector('#trailer-iframe');
        if (iframe) {
            const tempSrc = iframe.src;
            iframe.src = tempSrc;
        }
        
        detailsPage.classList.add('hidden');
        mainPage.classList.remove('hidden');
        window.scrollTo(0, 0);
    };

    // --- Modal Logic ---
    const openModal = () => {
        const randomIndex = Math.floor(Math.random() * movies.length);
        const randomMovie = movies[randomIndex];

        // Populate Modal Content
        modalImg.src = randomMovie.posterImg;;
        modalTitle.textContent = randomMovie.title;
        modalDesc.textContent = randomMovie.description;
        modalRating.textContent = randomMovie.rating;
        modalLink.dataset.movieId = randomMovie.id; // Set movie ID for the button

        // Show Modal with transition effects
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.remove('opacity-0');
            modalContent.classList.remove('scale-95');
        }, 10);
    };

    const closeModal = () => {
        // Hide Modal with transition effects
        modal.classList.add('opacity-0');
        modalContent.classList.add('scale-95');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    };
    
    // --- Event Listeners ---
    
    // 1. Initial Render: Show ALL movies by default
    filterMovies('all'); 

    // 2. Event Delegation for "Details" buttons on Movie Cards
    document.body.addEventListener('click', (event) => {
        const detailsBtn = event.target.closest('.details-btn');
        if (detailsBtn) {
            const movieId = detailsBtn.dataset.movieId;
            if (movieId) {
                showDetailsPage(movieId);
            }
        }
    });

    // 3. Event Listener for Genre Buttons (ใช้ Event Delegation)
    genreButtonsContainer.addEventListener('click', (event) => {
        const genreBtn = event.target.closest('.genre-btn');
        if (genreBtn) {
            // Debugging: แสดงหมวดหมู่ที่ถูกคลิกใน Console
            console.log('Genre button clicked:', genreBtn.dataset.genre);
            
            const selectedGenre = genreBtn.dataset.genre;
            filterMovies(selectedGenre);
            
            // Scroll to the movie grid for better UX
            document.getElementById('featured-section').scrollIntoView({ behavior: 'smooth' });
        }
    });


    // 4. Modal Controls
    modalLink.addEventListener('click', () => {
        const movieId = modalLink.dataset.movieId;
        if(movieId) {
            closeModal(); // Close modal first
            showDetailsPage(movieId); // Then transition to details page
        }
    });
    randomizeBtn.addEventListener('click', openModal);
    randomizeBtnHero.addEventListener('click', openModal);
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => e.target === modal && closeModal());
    document.addEventListener('keydown', (e) => e.key === 'Escape' && closeModal());
    
    // 5. Navigation Links (Home & Scroll)
    document.getElementById('home-link-nav').addEventListener('click', (e) => { e.preventDefault(); showMainPage(); });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            if (detailsPage.classList.contains('hidden') === false) {
                showMainPage();
            }
            setTimeout(() => {
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }, 50);
        });
    });

});
