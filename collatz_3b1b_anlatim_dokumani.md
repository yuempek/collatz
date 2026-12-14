# Kaosun İçindeki Gizli Altıgen: Collatz Sanısını Mod 6 Halkalarıyla Anlamak

> **Proje Sahibi ve Yazar:** Yunus Emre PEKTAŞ  
> **Format:** Popüler Matematik Video Anlatım ve Tanım Dokümanı (3Blue1Brown / Görsel Sezgi Üslubu)  
> **Hedef Kitle:** Temel dört işlem (toplama, çarpma, bölme, tek/çift kavramı) bilen herkes  
> **Tahmini Video Süresi:** ~18 Dakika · 9 Bölüm  
> **Temel Felsefe:** Hiçbir ara adımı atlamadan, her sembolü önce günlük dilde ve somut sayılarla açıklayarak; bir ilkokul oyunundan kapalı durum otomatına ve $\Phi(k)$ ilk-dönüş operatörüne uzanan kesintisiz bir keşif yolculuğu.

### Bölüm Akış Planı

| Zaman | Bölüm | Ana Sezgi / Kazanım |
| :---: | :---- | :------------------ |
| `00:00` | 1. İlkokul Aritmetiğiyle Başlayan Bilmece | $3x+1$ ve $x/2$ kuralları, $7$ ve $27$'nin yolculuğu |
| `02:00` | 2. Filmi Geriye Sarmak: Ters Ağaç | Kısır $3k$ dalları ve $13 \nleftarrow 4$ sahte öncül tuzağı |
| `04:30` | 3. Neden 6? İki Ritmin Çarpışması | $2$'lik ve $3$'lük ritimlerin birleşimi $\to$ yalnızca $6n+4$ |
| `06:45` | 4. Sayı Doğrusunu Bükmek: 6 Eşmerkezli Işın | $(n, r)$ halka-ışın koordinatları |
| `08:30` | 5. Çift Işınların Dansı | Halka indeksinin yarıya inmesi ve ayrık çıkış kapıları |
| `11:00` | 6. Tek Işınların Büyük Hunisi | Üç tek ışının $G_4$'ü mod 3 fermuarıyla doldurması |
| `12:45` | 7. Büyük Eleme | Sayıların üçte birinin ($G_6$ ve $G_3$) kalıcı olarak elenmesi |
| `14:15` | 8. 4 Düğümle Çalışan Makine | Durum otomatı, $x_0 = 12$'nin tam turu ve $k=0$ tekliği |
| `16:00` | 9. Tek Fonksiyona İndirgeme: $\Phi(k)$ | Geometrik ortalama ($0.806 < 1$), ne kanıtlandı & ne açık kaldı? |

---

## Bölüm 1: İlkokul Aritmetiğiyle Başlayan Bir Bilmece

**[GÖRSEL / ANİMASYON]**  
*Gözü yormayan derin gece mavisi bir zemin. Ekranın ortasında tek bir sayı parlar: **7**. Altında iki sade kural belirir:*
- *Sayı **tek** ise: $3$'le çarp, $1$ ekle.*
- *Sayı **çift** ise: İkiye böl.*

Aklınızdan herhangi bir pozitif tam sayı tutun. İstediğiniz kadar büyük ya da küçük olabilir. Şimdi şu basit oyunu oynayalım:

- Tuttuğunuz sayı **çift** ise, onu ikiye bölün.
- Tuttuğunuz sayı **tek** ise, onu $3$ ile çarpıp $1$ ekleyin.

Çıkan yeni sayıya aynı kuralı tekrar uygulayın. Ve tekrar. Ve tekrar…

Gelin **7** ile başlayıp her bir adımı birlikte yürüyelim:
1. $7$ tek $\rightarrow 3 \times 7 + 1 = \mathbf{22}$
2. $22$ çift $\rightarrow 22 / 2 = \mathbf{11}$
3. $11$ tek $\rightarrow 3 \times 11 + 1 = \mathbf{34}$
4. $34$ çift $\rightarrow 34 / 2 = \mathbf{17}$
5. $17$ tek $\rightarrow 3 \times 17 + 1 = \mathbf{52}$
6. $52$ çift $\rightarrow 52 / 2 = \mathbf{26}$
7. $26$ çift $\rightarrow 26 / 2 = \mathbf{13}$
8. $13$ tek $\rightarrow 3 \times 13 + 1 = \mathbf{40}$
9. $40$ çift $\rightarrow 40 / 2 = \mathbf{20}$
10. $20$ çift $\rightarrow 20 / 2 = \mathbf{10}$
11. $10$ çift $\rightarrow 10 / 2 = \mathbf{5}$
12. $5$ tek $\rightarrow 3 \times 5 + 1 = \mathbf{16}$
13. $16$ çift $\rightarrow 16 / 2 = \mathbf{8}$
14. $8$ çift $\rightarrow 8 / 2 = \mathbf{4}$
15. $4$ çift $\rightarrow 4 / 2 = \mathbf{2}$
16. $2$ çift $\rightarrow 2 / 2 = \mathbf{1}$

Peki $1$'e ulaştığınızda ne olur? $1$ tektir: $3 \times 1 + 1 = 4$, sonra $4 \to 2 \to 1 \to 4 \to 2 \to 1\dots$ Sayı sonsuza dek bu küçük üçlü döngüye oturur.

**[GÖRSEL / ANİMASYON]**  
*$7$'nin yolculuğu ekranda bir dağ silsilesi gibi yükselip alçalır: yukarı çıkışlar sıcak mercan renginde, inişler yumuşak zümrüt yeşiliyle çizilir. $52$'den sonra $40 \to 20 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1$ şelalesiyle yere iner ve $4 \to 2 \to 1$ döngüsü altın renkte nabız gibi atmaya başlar.*

İşte **Collatz Sanısı** tam olarak şu sorudur:  
> *Hangi pozitif tam sayıyla başlarsak başlayalım, bu yolculuk eninde sonunda mutlaka $1$'e ulaşır mı?*

Bilgisayarlarla kentilyonlarca sayı denendi; hepsi $1$'e indi. Hatta masum görünen **27** sayısı tam **111 adım** boyunca savrulup **9232**'ye kadar tırmanır ama sonunda o da $1$'e teslim olur. Yine de matematikte "kentilyon kez çalıştı" demek bir kanıt değildir. Bir yerlerde sonsuza dek büyüyen bir sayı ya da $4 \to 2 \to 1$ dışında gizli başka bir döngü olamaz mı?

İlk bakışta bu yolculuklar tamamen rastgele, kaotik bir zikzak gibi görünür. Ama bu projede sorduğumuz soru şu:  
**Ya bu kaosun altında, sayı doğrusunu doğru şekilde büktüğümüzde ortaya çıkan kusursuz bir geometrik makine gizliyse?**

---

## Bölüm 2: Filmi Geriye Sarmak — Ters Collatz Ağacı

Bir labirenti çözmenin en etkili yollarından biri, çıkıştan geriye doğru yürümektir. Gelin biz de $1$'den başlayıp şu soruyu soralım:  
*"Elimdeki bir $m$ sayısına, bir önceki adımda hangi sayılardan gelmiş olabilirim?"*

İleri giderken iki işlem yapıyorduk: çiftleri $2$'ye bölmek, tekleri $3$'le çarpıp $1$ eklemek. Öyleyse **geriye giderken** her iki işlemin tam tersini yaparız:

1. **Çift öncül (her zaman mümkün):** Herhangi bir $m$ sayısına, onun iki katından ($2m$) ikiye bölünerek gelmiş olabiliriz. Örneğin $1$'e $2$'den, $2$'ye $4$'ten, $4$'e $8$'den, $8$'e $16$'dan… Bu bize ana bir omurga verir:
   $$1 \leftarrow 2 \leftarrow 4 \leftarrow 8 \leftarrow 16 \leftarrow 32 \leftarrow 64 \leftarrow 128 \dots$$
2. **Tek öncül (koşullu):** Bir $m$ sayısına $3T + 1 = m$ işlemiyle gelmiş olmak için, $m$'den $1$ çıkarıp $3$'e böldüğümüzde:
   $$T = \frac{m - 1}{3}$$
   hem **tam sayı** hem de **tek** bir sayı elde etmeliyiz!

**[GÖRSEL / ANİMASYON]**  
*$1 \leftarrow 2 \leftarrow 4 \leftarrow 8 \leftarrow 16 \leftarrow 32 \leftarrow 64 \leftarrow 128$ ana omurgası ekranın altından yatay olarak uzar. Sonra tek öncüller yukarı ve aşağı doğru yeni dallar halinde filizlenir.*

Gelin bu kuralı ana omurgadaki sayılara tek tek uygulayalım:
- $m = 4 \implies (4-1)/3 = \mathbf{1}$ (Tek! İşte $1 \to 4$ döngüsü.)
- $m = 8 \implies (8-1)/3 = 7/3$ (Tam sayı değil, dal yok.)
- $m = 16 \implies (16-1)/3 = \mathbf{5}$ (Tek! $5$ yeni bir dal başlatır: $5 \leftarrow 10 \leftarrow 20 \leftarrow 40 \dots$)
- $m = 10 \implies (10-1)/3 = \mathbf{3}$ (Tek! $3 \leftarrow 6 \leftarrow 12 \leftarrow 24 \dots$)
- $m = 40 \implies (40-1)/3 = \mathbf{13}$ (Tek! $13 \leftarrow 26 \leftarrow 52 \dots$)
- $m = 64 \implies (64-1)/3 = \mathbf{21}$ (Tek! $21 \leftarrow 42 \leftarrow 84 \dots$)

Tam burada, geriye doğru yürürken **iki şaşırtıcı engel** ile karşılaşıyoruz:

### Engel 1: "Kısır $3k$ Dalları"
$3 \leftarrow 6 \leftarrow 12 \leftarrow 24\dots$ dalına ya da $21 \leftarrow 42 \leftarrow 84\dots$ dalına bakın. Bu dallardaki sayıların hepsi **$3$'ün katıdır**.  
$3$'ün katı olan bir sayıdan $1$ çıkarırsanız ($3k - 1$), sonuç asla $3$'e tam bölünmez (daima $2$ kalanını verir).  
Yani bu dallar sonsuza dek ikiyle çarpılarak uzar ama **hiçbir zaman yeni bir tek dal üretemez**. Ağacın kısır, yaprak zincirleridir.

### Engel 2: "Sahte Öncül Tuzağı" ($m = 13$ Örneği)
**[GÖRSEL / ANİMASYON]**  
*Kamera $40 \to 13$ dalına yaklaşır. $13$'ten yukarı doğru kesikli kırmızı bir ok çıkar: $(13 - 1) / 3 = 4$. Ancak $4$ kutusu kırmızı bir uyarı halkasıyla yanıp söner ve üzerine çarpı konur.*

$m = 13$ sayısını test edelim: $13 - 1 = 12$, ve $12 / 3 = \mathbf{4}$. Tam sayı çıktı! O zaman $4$'ten $13$'e gidebilir miyiz?  
**HAYIR!** Çünkü $4$ bir **çift** sayıdır. Collatz kuralında çift sayılara $3x+1$ uygulanmaz; $4$ sayısı $4/2 = 2$'ye gider, $13$'e değil!

İşte bu küçük kırmızı çarpı işareti, tüm problemin gizli kapısını aralar.

---

## Bölüm 3: Neden 6? — İki Ritmin Çarpışması

Az önce fark ettiğimiz gerçeği bir cümlede toplayalım. Bir $m$ sayısının geçerli bir tek öncüle sahip olması için **iki farklı ritmi** aynı anda tutturması gerekir:
1. $m - 1$ sayısı **$3$'e bölünmeli** ($3$'lük ritim).
2. Bölme sonucu olan $(m-1)/3$ sayısı **tek olmalı** ($2$'lik ritim).

Bir $2$'lik ritim ile bir $3$'lük ritim aynı anda çalışıyorsa, ikisinin birden tekrar ettiği en küçük ortak periyot kaçtır?  
$2 \times 3 = \mathbf{6}$!

Gelin $1$'den $36$'ya kadar tüm sayıları $6$'şarlı satırlar (6 sütun) halinde dizelim. Her sütun, sayıları $6$'ya böldüğümüzde aynı kalanı veren bir aileyi temsil eder ($n = 0, 1, 2, \dots$ olmak üzere):
- **1. Sütun ($6n+1$):** $1, 7, 13, 19, 25, 31, \dots$ (Tek)
- **2. Sütun ($6n+2$):** $2, 8, 14, 20, 26, 32, \dots$ (Çift)
- **3. Sütun ($6n+3$):** $3, 9, 15, 21, 27, 33, \dots$ (Tek)
- **4. Sütun ($6n+4$):** $4, 10, 16, 22, 28, 34, \dots$ (Çift)
- **5. Sütun ($6n+5$):** $5, 11, 17, 23, 29, 35, \dots$ (Tek)
- **6. Sütun ($6n+6$):** $6, 12, 18, 24, 30, 36, \dots$ (Çift)

**[GÖRSEL / ANİMASYON]**  
*$1$'den $36$'ya sayılar 6 sütunlu şeffaf bir cam tabloda belirir. Önce $3$'e bölünebilirlik filtresi devreye girer: yalnızca 1. sütun ($6n+1$) ve 4. sütun ($6n+4$) parlak kalır, diğer dört sütun soluklaşır. Ardından 1. sütundaki tüm sayılar kırmızı `×` ile elenir; 4. sütun ise altın rengiyle parlar.*

Şimdi her sütunda $(m - 1) / 3$ hesabını yapalım:
- Sütun 2, 3, 5 ve 6'da $(m-1)$ sayısı $3$'e **hiç bölünmez**.
- Sütun 1'de ($m = 6n+1$):
  $$\frac{(6n+1) - 1}{3} = \frac{6n}{3} = \mathbf{2n}$$
  Sonuç **her zaman çifttir!** ($1 \to 0$, $7 \to 2$, $13 \to 4$, $19 \to 6\dots$). Dolayısıyla bu sütunun tek bir elemanı bile geçerli tek öncül üretemez!
- Sütun 4'te ($m = 6n+4$):
  $$\frac{(6n+4) - 1}{3} = \frac{6n+3}{3} = \mathbf{2n + 1}$$
  Sonuç **her zaman tektir!** Üstelik $n = 0, 1, 2, 3, \dots$ değerlerini verdikçe:
  - $4 \leftarrow \mathbf{1}$
  - $10 \leftarrow \mathbf{3}$
  - $16 \leftarrow \mathbf{5}$
  - $22 \leftarrow \mathbf{7}$
  - $28 \leftarrow \mathbf{9}$
  - $34 \leftarrow \mathbf{11}$

Durup bir saniye bu güzelliğe bakalım:  
**Evrendeki bütün tek sayılar**, $3x+1$ kuralını uyguladığımızda **istisnasız olarak tek bir sütuna — $6n+4$ sütununa — düşer!** Ve o sütunu ne bir boşluk ne de bir çakışma bırakmadan birebir doldurur.

---

## Bölüm 4: Sayı Doğrusunu Bükmek — Eşmerkezli 6 Işın

Artık her sayının $6$'lık bir adresi olduğunu biliyoruz. Öyleyse düz bir sayı doğrusuna bakmayı bırakalım ve onu $6$'lı periyotla kendi etrafında saralım!

**[GÖRSEL / ANİMASYON]**  
*Düz tablo yumuşakça kıvrılır ve ekranın merkezinden dışarı doğru açılan eşmerkezli altıgen halkalara dönüşür. Merkeze en yakın $0$. halkada $\{1, 2, 3, 4, 5, 6\}$ saat yönünde yerleşir. Onun dışındaki $1$. halkada $\{7, 8, 9, 10, 11, 12\}$, sonra $\{13, 14, 15, 16, 17, 18\}$… Merkezden dışa doğru 6 renkli ışın uzanır.*

Bu yeni geometride her pozitif tam sayının tam olarak iki koordinatı vardır:
1. **Işın (Grup) Adresi:** $G_1, G_2, G_3, G_4, G_5, G_6$ (sırasıyla $6n+1, 6n+2, 6n+3, 6n+4, 6n+5, 6n+6$).
2. **Halka (Katman) İndeksi:** $n = 0, 1, 2, 3, \dots$ (merkezden kaç halka dışarıda olduğu).

Örneğin $16 = 6(2) + 4$ sayısı, **$G_4$ ışını** üzerinde **$n = 2$ halkasındadır**.  
Ve fark edin: **Collatz Sanısı artık geometrik bir soruya dönüştü.** $1$'e ulaşmak demek, halka indeksi $n$'yi küçülte küçülte en içteki $n = 0$ halkasının $1$ noktasına inmek demektir!

Şimdi bu altı ışının her birinde Collatz oklarının nasıl aktığını tek tek, hiçbir ara adımı atlamadan inceleyelim.

---

## Bölüm 5: Çift Işınların Dansı — Halka İndeksi Yarıya İnerken

Altı ışının üçü **çift** sayılardan oluşur: $G_2$ ($6n+2$), $G_4$ ($6n+4$) ve $G_6$ ($6n+6$).  
Çift sayılara uygulanan kural basittir: **ikiye böl ($x/2$)**.

Peki bir çift sayıyı ikiye böldüğümüzde hangi halkaya ve hangi ışına gider? Sürpriz şu: **Hedef ışın, mevcut halka indeksi $n$'nin kendisinin çift mi yoksa tek mi olduğuna bağlıdır!**

Gelin üç çift ışını sırayla hesaplayalım:

### 1. $G_2$ Işını ($6n + 2$):
$$\frac{6n + 2}{2} = 3n + 1$$
- Eğer halka indeksi $n$ **çift** ise ($n = 2k$): $3(2k) + 1 = \mathbf{6k + 1}$ $\longrightarrow$ **$G_1$ ışınına** gider!  
  *(Örnekler: $2 \to 1$, $14 \to 7$, $26 \to 13$.)*
- Eğer halka indeksi $n$ **tek** ise ($n = 2k+1$): $3(2k+1) + 1 = \mathbf{6k + 4}$ $\longrightarrow$ **$G_4$ ışınına** gider!  
  *(Örnekler: $8 \to 4$, $20 \to 10$, $32 \to 16$.)*

### 2. $G_4$ Işını ($6n + 4$):
$$\frac{6n + 4}{2} = 3n + 2$$
- Eğer $n$ **çift** ise ($n = 2k$): $3(2k) + 2 = \mathbf{6k + 2}$ $\longrightarrow$ **$G_2$ ışınına** gider!  
  *(Örnekler: $4 \to 2$, $16 \to 8$, $28 \to 14$.)*
- Eğer $n$ **tek** ise ($n = 2k+1$): $3(2k+1) + 2 = \mathbf{6k + 5}$ $\longrightarrow$ **$G_5$ ışınına** gider!  
  *(Örnekler: $10 \to 5$, $22 \to 11$, $34 \to 17$.)*

### 3. $G_6$ Işını ($6n + 6$):
$$\frac{6n + 6}{2} = 3n + 3$$
- Eğer $n$ **çift** ise ($n = 2k$): $3(2k) + 3 = \mathbf{6k + 3}$ $\longrightarrow$ **$G_3$ ışınına** gider!  
  *(Örnekler: $6 \to 3$, $18 \to 9$, $30 \to 15$.)*
- Eğer $n$ **tek** ise ($n = 2k+1$): $3(2k+1) + 3 = \mathbf{6k + 6}$ $\longrightarrow$ **Kendi ışınında ($G_6$) kalır ve merkeze yaklaşır!**  
  *(Örnekler: $12 \to 6$, $24 \to 12$.)*

**[GÖRSEL / ANİMASYON]**  
*Halkalar üzerinde önce $G_2$ okları yeşil yaylarla, sonra $G_4$ okları kehribar yaylarla, en son $G_6$ okları camgöbeği yaylarla çizilir. Her ok dış halkadan iç halkaya doğru zarifçe kıvrılır.*

Burada göz kamaştırıcı **üç düzen** ortaya çıkar:
1. **Kesin Daralma:** Halka indeksi $n$ çiftse $n/2$'ye, tekse $(n-1)/2$'ye iner — yani her zaman **$n$'nin aşağı yuvarlanmış yarısına** ($\lfloor n/2 \rfloor$). Her çift adımda merkeze doğru kesin bir çekim vardır.
2. **Ayrık Çıkış Kapıları:** Çift ışınlardan tek ışınlara çıkışlar birbirine hiç karışmaz; her çift ışının yalnızca **bir tek** çıkış kapısı vardır:
   $$G_2 \longrightarrow G_1, \qquad G_4 \longrightarrow G_5, \qquad G_6 \longrightarrow G_3.$$
3. **$G_6$'dan Kaçınılmaz Çıkış (Somut Örnek):** $G_6$ ışını çift kaldığı sürece yalnızca kendi içinde merkeze doğru büzülür; $G_2$ ve $G_4$ ile hiçbir bağı yoktur. Örneğin **$24$** sayısını izleyelim:
   - $24 = 6(\mathbf{3}) + 6$ ($n = 3$ tek $\implies G_6$'da kalır) $\longrightarrow 12$
   - $12 = 6(\mathbf{1}) + 6$ ($n = 1$ tek $\implies G_6$'da kalır) $\longrightarrow 6$
   - $6 = 6(\mathbf{0}) + 6$ ($n = 0$ **çift!** $\implies$ çıkış kapısı açılır!) $\longrightarrow \mathbf{3}$ ($G_3$ ışını!)
   
   Halka indeksi her adımda $3 \to 1 \to 0$ şeklinde küçüldüğü için, $G_6$ içinde hiçbir sayı sonsuza dek kalamaz — sonlu adımda mutlaka çift bir $n$'ye denk gelir ve $G_3$'e çıkar!

---

## Bölüm 6: Tek Işınların Büyük Hunisi — Bütün Yollar $G_4$'e Çıkar

Şimdi diğer üç ışına, yani **tek** sayılara ($G_1, G_3, G_5$) bakalım. Kuralımız: **$3x + 1$**.

1. **$G_1$ Işını ($6n + 1$):**
   $$3(6n + 1) + 1 = 18n + 4 = 6(\mathbf{3n}) + 4 \quad \text{($G_4$ ışını)}$$
   *(Örnekler: $1 \to 4$, $7 \to 22$, $13 \to 40$. Hedef halka indeksi $k = 3n$, yani $0, 3, 6, 9\dots$)*

2. **$G_3$ Işını ($6n + 3$):**
   $$3(6n + 3) + 1 = 18n + 10 = 6(\mathbf{3n + 1}) + 4 \quad \text{($G_4$ ışını)}$$
   *(Örnekler: $3 \to 10$, $9 \to 28$, $15 \to 46$. Hedef halka indeksi $k = 3n+1$, yani $1, 4, 7, 10\dots$)*

3. **$G_5$ Işını ($6n + 5$):**
   $$3(6n + 5) + 1 = 18n + 16 = 6(\mathbf{3n + 2}) + 4 \quad \text{($G_4$ ışını)}$$
   *(Örnekler: $5 \to 16$, $11 \to 34$, $17 \to 52$. Hedef halka indeksi $k = 3n+2$, yani $2, 5, 8, 11\dots$)*

**[GÖRSEL / ANİMASYON]**  
*Kamera hafifçe geri çekilir (9 halka görünür). Mercan ($G_1$), gök mavisi ($G_3$) ve lavanta ($G_5$) ışınlarından fırlayan parlak yaylar dev bir huni gibi alt ortadaki tek bir ışına — $G_4$ ($6k+4$) ışınına — dökülür. $G_4$ üzerindeki kutular sırayla mercan, mavi, lavanta, mercan, mavi, lavanta şeklinde tek bir boşluk kalmadan dolar.*

Gördüğünüz şey, Bölüm 3'te tersten keşfettiğimiz gerçeğin ileri yöndeki simetrisidir:  
Üç tek ışının tamamı **tek bir ışına ($G_4$)** dökülür ve $G_4$'ün halka indekslerini $3$'e bölümünden kalanlara ($3n,\; 3n+1,\; 3n+2$) göre kusursuz bir fermuar gibi kenetlenerek doldurur!

---

## Bölüm 7: Büyük Eleme — Sayıların Üçte Biri Sistemden Kalıcı Olarak Düşer

Şimdi geri çekilip 6 ışının tamamına birden bakalım. Elimizde artık sistemin bütün okları var. Kendimize çok basit bir soru soralım:

> *"Hangi ışınlara dışarıdan hiç ok gelmiyor?"*

Tüm kurallarımızı tek tek kontrol edelim:
- **$G_6$ ($6n+6$):** Çift oklar $G_1, G_2, G_3, G_4, G_5$ ve kendi içindeki $G_6$'ya gider. Tek okların hepsi $G_4$'e gider. Yani dışarıdan **$G_6$'ya gelen ok sayısı SIFIRDIR!**
- **$G_3$ ($6n+3$):** $G_3$'e yalnızca $G_6$'dan ok gelir. Başka hiçbir ışından $G_3$'e girilemez!

**[GÖRSEL / ANİMASYON]**  
*$G_6$ ışınındaki ışık tanecikleri merkeze doğru kayıp $G_3$'e, oradan da tek bir sıçramayla $G_4$'e akar. Arkalarından $G_6$ ve $G_3$ ışınları yavaşça kararır ve üzerlerine kesikli bir çerçeve çizilir: **"Geçici Bölge — Tek Yönlü Çıkış."** Geriye yalnızca dört parlak ışın kalır: $G_4, G_2, G_1, G_5$.*

Bu olağanüstü bir yapısal kanıttır:  
$3$'ün katı olan herhangi bir sayıyla ($G_6$ veya $G_3$) başlarsanız, sonlu sayıda adımda $G_6 \to G_3 \to G_4$ tek yönlü kapısından geçersiniz ve **bir daha ömrünüz boyunca $3$'ün katlarına geri dönemezsiniz!**

Dolayısıyla tüm pozitif tam sayıların **üçte birini** oluşturan $G_6$ ve $G_3$ sınıflarında:
- Hiçbir Collatz döngüsü barınamaz.
- Bütün sonsuz yörüngeler bu bölgeyi sonlu adımda kalıcı olarak terk eder.

---

## Bölüm 8: Sonsuzluktan 4 Düğümle Çalışan Bir Makineye — Durum Otomatı

Artık sonsuz sayıdaki tam sayının ne yaptığını tek bir **haritada (Durum Geçiş Otomatında)** görebiliriz.

**[GÖRSEL / ANİMASYON]**  
*Eşmerkezli halkalar yumuşakça katlanarak 6 cam kutudan oluşan bir makine şemasına dönüşür. En üst ortada büyük, altın çerçeveli **"MERKEZ KAVŞAK: $G_4$ ($6n+4$)"** kutusu durur. Etrafında $G_2$, $G_1$, $G_5$ ve altta geçici giriş kapıları $G_6 \to G_3$ yer alır. Parlak bir jeton $x_0 = 12$ değerinden yola çıkarak kutudan kutuya zıplar.*

Gelin bu makineyi canlı test etmek için **$x_0 = 12$** sayısını içeri bırakalım — bu tek örnek, sistemdeki **6 sınıfın tamamını** dolaşır:
1. $12$ ($G_6$, $n=1$ tek) $\xrightarrow{/2}$ $6$ ($G_6$, $n=0$ çift)
2. $6$ ($G_6$) $\xrightarrow{/2}$ $3$ ($G_3$, $n=0$)
3. $3$ ($G_3$) $\xrightarrow{3x+1}$ $\mathbf{10}$ (**$G_4$ Merkez Kavşak!** $G_6$ ve $G_3$ artık sonsuza dek geride kaldı!)
4. $10$ ($G_4$, $n=1$ tek) $\xrightarrow{/2}$ $5$ ($G_5$, $n=0$)
5. $5$ ($G_5$) $\xrightarrow{3x+1}$ $\mathbf{16}$ (**$G_4$**, $n=2$ çift)
6. $16$ ($G_4$) $\xrightarrow{/2}$ $8$ ($G_2$, $n=1$ tek)
7. $8$ ($G_2$) $\xrightarrow{/2}$ $\mathbf{4}$ (**$G_4$**, $n=0$ çift)
8. $4$ ($G_4$) $\xrightarrow{/2}$ $2$ ($G_2$, $n=0$ çift)
9. $2$ ($G_2$) $\xrightarrow{/2}$ $1$ ($G_1$, $n=0$)
10. $1$ ($G_1$) $\xrightarrow{3x+1}$ $\mathbf{4}$ (**$G_4$** $\to 2 \to 1 \to 4$ döngüsü!)

Şimdi makineden $G_4$ kutusunu parmağınızla kapattığınızı hayal edin. Geriye ne kalır? Yalnızca $G_2 \to G_1$ tek yönlü oku! Kapalı hiçbir yol kalmaz.  
Bunun matematiksel anlamı çok güçlüdür:  
> **Olası her Collatz döngüsü ve her sonsuz yörünge, $G_4$ ($6k+4$) kavşağından sonsuz kez geçmek zorundadır.**

### Özet Harita (Bölüm Grafı) ve En İç Halka ($n = 0$)
Sayıların kaçıncı halkada olduğuna bakmayıp yalnızca 6 ışını birer köşeye sıkıştırdığımızda (matematikte buna **bölüm grafı** denir), en içteki $\{1, 2, 3, 4, 5, 6\}$ altıgeninde $6 \to 3 \to 4$ ve $5 \to 4$ yolları doğrudan $4$'te birleşir.  
$G_4 \to G_2 \to G_1 \to G_4$ ana çevriminde ise halka indeksi $k$, iki kez yarıya inip bir kez $3$'le çarpılır:
$$k \;\xrightarrow{/2}\; \frac{k}{2} \;\xrightarrow{/2}\; \frac{k}{4} \;\xrightarrow{\times 3}\; \frac{3k}{4}.$$
Aynı halkada kalabilmek için $\dfrac{3k}{4} = k$ olması gerekir. Bu denklemin tek çözümü **$k = 0$**'dır! Yani en iç halkadaki tek kapalı çevrim **$4 \to 2 \to 1 \to 4$** döngüsüdür.

---

## Bölüm 9: Her Şey Tek Bir Fonksiyona İndirgeniyor — $\Phi(k)$ ve Dürüst Kapanış

Madem her yörünge dönüp dolaşıp **$G_4(k)$** kavşağına geri geliyor, o halde ara durakları ($G_2, G_1, G_5$) paketleyip şu soruyu sorabiliriz:  
*"$G_4$'ten $k$ halkasından ayrılan bir sayı, $G_4$'e bir sonraki dönüşünde hangi halkaya iner?"*

Üç olası yolun tamamını zaten biliyoruz — her birini ara adımını görerek yazalım:
1. **$k$ sayısı $4$'ün katı ise ($k = 4j$):**  
   $G_4(4j) \xrightarrow{/2} G_2(2j) \xrightarrow{/2} G_1(j) \xrightarrow{3x+1} G_4(\mathbf{3j})$.  
   Yeni indeks: $\mathbf{\dfrac{3k}{4}}$ *(Küçülme: $\times 0.75$)*.
2. **$k$ sayısı $4$'e bölündüğünde $2$ kalanını veriyorsa ($k = 4j + 2$):**  
   $G_4(4j+2) \xrightarrow{/2} G_2(2j+1) \xrightarrow{/2} G_4(\mathbf{j})$.  
   Yeni indeks: $\mathbf{\dfrac{k - 2}{4}}$ *(Güçlü küçülme: $\times 0.25$)*.
3. **$k$ sayısı tek ise ($k = 2m + 1$):**  
   $G_4(2m+1) \xrightarrow{/2} G_5(m) \xrightarrow{3x+1} G_4(\mathbf{3m + 2})$.  
   Yeni indeks: $\mathbf{\dfrac{3k + 1}{2}}$ *(Büyüme: $\times 1.50$)*.

İşte koca Collatz Sanısı'nın tamamı, $G_4$'ün halka indeksi $k$ üzerinde çalışan tek bir fonksiyona ($\Phi$) sıkıştırılmış oldu:
$$\Phi(k) = \begin{cases} \dfrac{3k}{4}, & k \equiv 0 \pmod 4, \\[6pt] \dfrac{k - 2}{4}, & k \equiv 2 \pmod 4, \\[6pt] \dfrac{3k + 1}{2}, & k \text{ tek.} \end{cases}$$

**[GÖRSEL / ANİMASYON]**  
*$\Phi(k)$ grafiğinde **$k_0 = 4$** ($x_0 = 6(4)+4 = 28$) için hızlı bir yolculuk çizilir:  
$4 \xrightarrow{\times 3/4} 3 \xrightarrow{\text{tek}} 5 \xrightarrow{\text{tek}} 8 \xrightarrow{\times 3/4} 6 \xrightarrow{\times 1/4} 1 \xrightarrow{\text{tek}} 2 \xrightarrow{\times 1/4} \mathbf{0}$!  
Sadece 7 kavşak dönüşünde $k = 0$ ($x = 4 \to 2 \to 1$) hedefine ulaşılır.*

Peki bu üç kural ortalama olarak büyütüyor mu, küçültüyor mu?  
Çarpma işlemlerinin ortalaması toplama ile değil, çarpımın köküyle (**geometrik ortalama**) alınır. $k$'nın $4$'e bölümünden kalan 4 eşit olasılıklı durumun ($0, 1, 2, 3$ — yani bir kez $\times\frac{3}{4}$, bir kez $\times\frac{1}{4}$, iki kez $\times\frac{3}{2}$) dört adımlık birleşik çarpımı $\frac{3}{4} \times \frac{1}{4} \times \frac{3}{2} \times \frac{3}{2} = \frac{27}{64} \approx 0.42$'dir. Bunun $4$. dereceden kökü:
$$\left(\frac{27}{64}\right)^{1/4} \approx \mathbf{0.806} < 1.$$
Her $G_4$ dönüşünde halka indeksi ortalama olarak **%19.4 küçülür**! Bu yüzden yörüngeler neredeyse bir yerçekimine kapılmış gibi merkeze ($k = 0$) çekilir.

### Ne Kanıtladık, Geriye Ne Kaldı?
3Blue1Brown ruhunun en değerli kuralı bilimsel dürüstlüktür: **Bu çerçeve neleri kesinleştiriyor, neresi hâlâ açık?**

Bu Mod 6 geometrisi ve durum otomatı şunları **%100 kesinlikle kanıtlar**:
1. Tüm pozitif tam sayıların üçte biri ($G_6$ ve $G_3$) geçici bir giriş bölgesidir ve hiçbir döngü içeremez.
2. Tüm Collatz dinamiği tek bir altın kavşak ($G_4$) etrafındaki 4-durumlu kapalı otomata ve tek bir $\Phi(k)$ fonksiyonuna indirgenir.
3. Bölüm grafında tüm akış $1 \to 4 \to 2 \to 1$'e kapanır ve tek-dönüşlü temel çevrimin tek çözümü $k = 0$'dır.

Geriye kalan **tek açık kapı** ise şudur: Ortalama çarpan $0.806 < 1$ olsa da, tek indeksli $\Phi(2m+1) = (3k+1)/2$ kolunun çok özel bir kombinasyonla sonsuza kaçmayacağını veya $k \ge 1$ düzeyinde çok-adımlı gizli bir döngü oluşturmayacağını **istisnasız her sayı için** göstermek hâlâ matematiğin en büyük açık sorularından biridir.

Ama artık karşımızda kör bir kaos yok: Karşımızda $6$ ışınlı, üçte biri kendiliğinden boşalan, her yolu tek bir altın kavşaktan geçen, şeffaf ve büyüleyici bir geometrik makine var — ve bunu etkileşimli web arayüzünde dilediğiniz sayıyı girerek canlı olarak keşfedebilirsiniz.
