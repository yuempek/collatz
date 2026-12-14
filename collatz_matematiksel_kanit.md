# Collatz Sanısının Mod 6 Kalan Sınıfları, Eşmerkezli Halka Parçalanışı ve Durum Geçiş Otomatı Üzerinden Matematiksel Analizi ve Kanıt Adımları

> **Proje Sahibi ve Yazar:** Yunus Emre PEKTAŞ  
> **Kaynak Doküman:** `collatz.pptx` (Slayt 1–16)  
> **Konu:** Pozitif tam sayıların $\pmod 6$ eşmerkezli halka temsili, ters öncül kısıtları, katman-parite geçiş operatörleri ve kapalı sonlu durum otomatı (Finite State Automaton) indirgemesi.

---

## Özet (Abstract)

Bu doküman, `collatz.pptx` sunumunda görsel, cebirsel ve algoritmik olarak inşa edilen Collatz ($3x+1$) argümanını aksiyomatik ve biçimsel (formal) bir matematiksel kanıtlama dokümanına dönüştürmektedir. Yaklaşım dört ana aşamadan oluşur:

1. **Ters Collatz Ağacı ve Parite-Bölünebilirlik Elemesi (Slayt 1–2):** Geriye doğru öncül fonksiyonu $T = (m-1)/3$ incelenerek, $(m-1) \equiv 0 \pmod 3$ koşulunu sağlayan sayıların yarısının ($m \equiv 1 \pmod 6$) çift bölüm verdiği ve geçerli tek öncül üretemediği; yalnızca $m \equiv 4 \pmod 6$ sınıfının tüm tek tam sayıları birebir ve örten biçimde ürettiği kanıtlanır.
2. **$\mathbb{Z}^+$ Uzayının Mod 6 Eşmerkezli Halkalara Parçalanışı (Slayt 3):** Tüm pozitif tam sayılar, $n \in \mathbb{N}_0$ katman (halka) indeksi ve $r \in \{1,2,3,4,5,6\}$ ışın (grup) indeksi olmak üzere $x = 6n + r$ koordinat sistemine ayrıştırılır.
3. **Çift ve Tek Sınıfların Deterministik Geçiş Operatörleri (Slayt 4–12):** Çift sınıfların ($6n+2, 6n+4, 6n+6$) ikiye bölme altında katman indeksini $n \mapsto \lfloor n/2 \rfloor$ olarak kesin küçülttüğü; tek sınıfların ($6n+1, 6n+3, 6n+5$) tamamının ise $3x+1$ altında tek bir evrensel kapı sınıfına ($6k+4$) bijektif olarak aktığı ispatlanır.
4. **Kapalı Durum Otomatı, $3$'ün Katlarının Geçiciliği ve Bölüm Grafı Yakınsaması (Slayt 13–16):** $6n+6$ ve $6n+3$ sınıflarının dışarıdan giriş almayan geçici (transient) bölgeler olduğu, sistemin $\{6n+4, 6n+2, 6n+1, 6n+5\}$ çekirdek otomatına kapandığı ve Mod 6 bölüm grafında ($\mathbb{Z}^+ / \equiv_6$) tüm akışın $1 \to 4 \to 2 \to 1$ temel döngüsüne yakınsadığı gösterilir. Son bölümde, halka indeksi $n$'nin tam $\mathbb{Z}^+$ uzayındaki büyüme/küçülme oranı üzerinden tam yakınsama için gereken ek analitik koşul matematiksel titizlikle değerlendirilir.

---

## Bölüm 1. Temel Tanımlar ve Ters Collatz Ağacının Yapısı (Slayt 1–2)

### Tanım 1.1 (Collatz Fonksiyonu)
Pozitif tam sayılar kümesi $\mathbb{Z}^+ = \{1, 2, 3, \dots\}$ ve negatif olmayan tam sayılar kümesi $\mathbb{N}_0 = \{0, 1, 2, \dots\}$ olsun. Standart Collatz dönüşümü $C: \mathbb{Z}^+ \to \mathbb{Z}^+$, tek sayılar kümesi $\mathbb{T} = \{2m+1 \mid m \in \mathbb{N}_0\}$ ve çift sayılar kümesi $\mathbb{C} = \{2m+2 \mid m \in \mathbb{N}_0\}$ üzerinde şu şekilde tanımlanır:

$$C(x) = \begin{cases} 3x + 1, & x \in \mathbb{T} \quad (\text{Tek}), \\ \dfrac{x}{2}, & x \in \mathbb{C} \quad (\text{Çift}). \end{cases}$$

### Tanım 1.2 (Ters Collatz Çok-Değerli Dönüşümü)
Verilen bir $m \in \mathbb{Z}^+$ sayısına tek adımda ulaşan öncüllerin kümesi $C^{-1}(m) = \{x \in \mathbb{Z}^+ \mid C(x) = m\}$ iki olası bileşenden oluşur:

1. **Çift Öncül ($\text{Ç}$):** Her $m \in \mathbb{Z}^+$ için $\text{Ç}(m) = 2m \in \mathbb{C}$ daima geçerli bir öncüldür, çünkü $C(2m) = (2m)/2 = m$'dir.
2. **Tek Öncül ($T$):** $T(m) = \dfrac{m - 1}{3}$ ifadesinin geçerli bir öncül olması için **hem tam sayı olması hem de tek olması** gerekir:
   $$T(m) \in \mathbb{T} \iff m - 1 \equiv 0 \pmod 3 \quad \text{ve} \quad \frac{m - 1}{3} \equiv 1 \pmod 2.$$

---

### Lemma 1.3 (Tek Öncül Varlık Kriteri ve $\pmod 6$ Ayrımı — Slayt 1 & 2)
Bir $m \in \mathbb{Z}^+$ sayısının geçerli bir tek öncüle ($T \in \mathbb{T}$) sahip olması için gerek ve yeter koşul:
$$m \equiv 4 \pmod 6$$
olmasıdır. Özellikle:
1. $m \equiv 1 \pmod 6$ ise $(m-1) \equiv 0 \pmod 3$ sağlanmasına rağmen $\dfrac{m-1}{3}$ **çift** bir tam sayıdır; dolayısıyla geçerli bir Collatz tek öncülü değildir (Slayt 1'deki $m=13 \nleftarrow 4$ kırmızı kutu örneği ve Slayt 2'deki `x` sınıfı).
2. $m \equiv 2, 3, 5, 0 \pmod 6$ ise $3 \nmid (m-1)$ olduğundan $\dfrac{m-1}{3} \notin \mathbb{Z}$.
3. $m = 6k + 4$ ($k \in \mathbb{N}_0$) biçimindeki sayılar ile tüm tek pozitif tam sayılar $\mathbb{T}$ arasında $T(6k+4) = 2k+1$ eşlemesi **birebir ve örtendir (bijeksiyon)**.

#### Kanıt
Her $m \in \mathbb{Z}^+$ sayısı $\pmod 6$'ya göre altı ayrık kalan sınıfından birindedir ($m = 6k + r$, $k \in \mathbb{N}_0$, $r \in \{1, 2, 3, 4, 5, 6\}$):

- $3 \mid (m - 1)$ koşulu $m \equiv 1 \pmod 3$ demektir; bu da $\pmod 6$'da yalnızca $r = 1$ ($m = 6k+1$) ve $r = 4$ ($m = 6k+4$) sınıflarında sağlanır.
- **Durum A ($m = 6k + 1$):**
  $$\frac{m - 1}{3} = \frac{(6k + 1) - 1}{3} = 2k.$$
  $2k$ daima çift olduğundan ($k=0$ için $0 \notin \mathbb{Z}^+$, $k \ge 1$ için $2k \in \mathbb{C}$), $C(2k) = k \neq 6k+1$'dir. Örneğin $m = 13$ ($k=2$) için $(13-1)/3 = 4 \in \mathbb{C}$ olup $C(4) = 2 \neq 13$'tür. Dolayısıyla $m = 6k+1$ sınıfının **tek öncülü yoktur**.
- **Durum B ($m = 6k + 4$):**
  $$T = \frac{m - 1}{3} = \frac{(6k + 4) - 1}{3} = 2k + 1 \in \mathbb{T}.$$
  $2k + 1$ daima pozitif ve tektir; ayrıca $C(2k+1) = 3(2k+1) + 1 = 6k + 4 = m$ eşitliği sağlanır. $k \in \mathbb{N}_0$ değiştikçe $2k+1$ ifadesi $\mathbb{T} = \{1, 3, 5, 7, \dots\}$ kümesinin her elemanını tam olarak bir kez üretir. $\blacksquare$

---

### Sonuç 1.4 ($3k$ Dallarının Tek-Öncül Kısırlığı — Slayt 1)
$3$'ün katı olan bir $m = 3s$ ($s \in \mathbb{Z}^+$) sayısından geriye doğru $\times 2$ işlemiyle üretilen sonsuz çift zincirin hiçbir elemanı $m_j = 2^j \cdot 3s$ ($j \in \mathbb{N}_0$) yeni bir tek dal üretemez.

#### Kanıt
Her $j \in \mathbb{N}_0$ için $2^j \cdot 3s \equiv 0 \pmod 3 \implies 2^j \cdot 3s - 1 \equiv 2 \pmod 3 \neq 0 \pmod 3$'tür. Lemma 1.3 gereği bu zincirdeki hiçbir sayının tek öncülü yoktur. (Slayt 1'de $3 \leftarrow 6 \leftarrow 12 \dots (3k)$ ve $21 \leftarrow 42 \leftarrow 84 \dots (3k)$ olarak gösterilen dallar ters ağaçta yalnızca ikiyle çarpılarak büyüyen yalın yaprak zincirleridir.) $\blacksquare$

```mermaid
flowchart RL
    subgraph AnaOmurga ["2'nin Kuvvetleri Ana Omurgası (×2)"]
        n1["1"] --- n2["2"] --- n4["4"] --- n8["8"] --- n16["16"] --- n32["32"] --- n64["64"] --- n128["128"]
    end
    n4 -->|"T=(4-1)/3"| t1["1 (Temel Döngü)"]
    n16 -->|"T=(16-1)/3"| n5["5"]
    n5 --- n10["10"] --- n20["20"] --- n40["40"]
    n10 -->|"T=(10-1)/3"| n3["3"] --- n3k["6 - 12 ... (3k: Kısır Dal)"]
    n40 -->|"T=(40-1)/3"| n13["13"] --- n26["26"] --- n52["52"]
    n13 -.->|"(13-1)/3 = 4 (ÇİFT - GEÇERSİZ)"| bad4["4 (Geçersiz Tek Öncül)"]
    n64 -->|"T=(64-1)/3"| n21["21"] --- n21k["42 - 84 ... (3k: Kısır Dal)"]
    style bad4 fill:#ffcccc,stroke:#cc0000,color:#990000
```

### Tablo 1.1: Slayt 2'deki $n = 1 \dots 36$ Ters Öncül Sınıflandırması

| $n$ | Sınıf | Öncül Türü | $n$ | Sınıf | Öncül Türü | $n$ | Sınıf | Öncül Türü |
| :-: | :---: | :--------: | :-: | :---: | :--------: | :-: | :---: | :--------: |
| **1** | $6(0)+1$ | `x` ($(1-1)/3=0$ çift) | **13** | $6(2)+1$ | `x` ($(13-1)/3=4$ çift) | **25** | $6(4)+1$ | `x` ($(25-1)/3=8$ çift) |
| **2** | $6(0)+2$ | `Ç` | **14** | $6(2)+2$ | `Ç` | **26** | $6(4)+2$ | `Ç` |
| **3** | $6(0)+3$ | `T` | **15** | $6(2)+3$ | `T` | **27** | $6(4)+3$ | `T` |
| **4** | $6(0)+4$ | **$T = 1$** | **16** | $6(2)+4$ | **$T = 5$** | **28** | $6(4)+4$ | **$T = 9$** |
| **5** | $6(0)+5$ | `T` | **17** | $6(2)+5$ | `T` | **29** | $6(4)+5$ | `T` |
| **6** | $6(0)+6$ | `Ç` | **18** | $6(2)+6$ | `Ç` | **30** | $6(4)+6$ | `Ç` |
| **7** | $6(1)+1$ | `x` ($(7-1)/3=2$ çift) | **19** | $6(3)+1$ | `x` ($(19-1)/3=6$ çift) | **31** | $6(5)+1$ | `x` ($(31-1)/3=10$ çift) |
| **8** | $6(1)+2$ | `Ç` | **20** | $6(3)+2$ | `Ç` | **32** | $6(5)+2$ | `Ç` |
| **9** | $6(1)+3$ | `T` | **21** | $6(3)+3$ | `T` | **33** | $6(5)+3$ | `T` |
| **10** | $6(1)+4$ | **$T = 3$** | **22** | $6(3)+4$ | **$T = 7$** | **34** | $6(5)+4$ | **$T = 11$** |
| **11** | $6(1)+5$ | `T` | **23** | $6(3)+5$ | `T` | **35** | $6(5)+5$ | `T` |
| **12** | $6(1)+6$ | `Ç` | **24** | $6(3)+6$ | `Ç` | **36** | $6(5)+6$ | `Ç` |

---

## Bölüm 2. $\mathbb{Z}^+$ Uzayının Mod 6 Eşmerkezli Halkalar Temsili (Slayt 3)

Collatz dönüşümü ileri yönde $\bmod 2$ paritesine, ters yönde $\bmod 3$ bölünebilirliğine bağlı olduğundan, sistemin en küçük ortak yapısal modülü $\operatorname{EKOK}(2, 3) = 6$'dır.

### Tanım 2.1 (Eşmerkezli Halka-Işın Koordinat Sistemi)
Her $x \in \mathbb{Z}^+$ sayısı, tek türlü belirlenecek şekilde bir **halka (katman) indeksi** $n \in \mathbb{N}_0$ ve bir **ışın (grup) indeksi** $r \in \{1, 2, 3, 4, 5, 6\}$ ile

$$x = 6n + r, \qquad n = \left\lfloor \frac{x - 1}{6} \right\rfloor, \qquad r = ((x - 1) \bmod 6) + 1$$

biçiminde yazılır. Bu gösterim $\mathbb{Z}^+$ kümesini 6 ayrık ışına ($G_1, \dots, G_6$) parçalar:

$$\mathbb{Z}^+ = \bigsqcup_{r=1}^{6} G_r, \qquad G_r = \{6n + r \mid n \in \mathbb{N}_0\}.$$

| Grup | Cebirsel Form | Parite | İlk 6 Halka ($n = 0, 1, 2, 3, 4, 5$) Elemanları |
| :--: | :-----------: | :----: | :---------------------------------------------: |
| $G_1$ | $6n + 1$ | **Tek** | $1,\; 7,\; 13,\; 19,\; 25,\; 31$ |
| $G_2$ | $6n + 2$ | **Çift** | $2,\; 8,\; 14,\; 20,\; 26,\; 32$ |
| $G_3$ | $6n + 3$ | **Tek** | $3,\; 9,\; 15,\; 21,\; 27,\; 33$ |
| $G_4$ | $6n + 4$ | **Çift** | $4,\; 10,\; 16,\; 22,\; 28,\; 34$ |
| $G_5$ | $6n + 5$ | **Tek** | $5,\; 11,\; 17,\; 23,\; 29,\; 35$ |
| $G_6$ | $6n + 6$ | **Çift** | $6,\; 12,\; 18,\; 24,\; 30,\; 36$ |

Geometrik olarak (Slayt 3 ve Slayt 16), $n$-inci halka yarıçapı $R_n = R_0 (n+1)$ olan eşmerkezli bir çemberi, $r \in \{1,\dots,6\}$ ise $\theta_r = -\frac{\pi}{2} + (r-1)\frac{\pi}{3}$ kutupsal açısındaki 6 ışını temsil eder. Merkeze yaklaşmak $n$ halka indeksinin küçülmesi, en içteki $n=0$ halkasının $r=1$ noktası ise hedef sabit nokta $x = 6(0)+1 = 1$'dir.

---

## Bölüm 3. Çift Sınıfların İndirgeme Operatörleri (Slayt 4–9)

Çift sınıflar $\mathbb{C} = G_2 \sqcup G_4 \sqcup G_6$ üzerinde Collatz dönüşümü $C(x) = x/2$ olarak etki eder. Hedef sınıf, mevcut halka indeksi $n$'nin kendi paritesine ($n = 2k$ veya $n = 2k+1$, $k \in \mathbb{N}_0$) bağlıdır.

### Teorem 3.1 (Çift Kalan Sınıflarının Geçiş ve Katman Küçültme Yasaları — Slayt 4, 5, 6)
Her $n \in \mathbb{N}_0$ için $k = \lfloor n/2 \rfloor \in \mathbb{N}_0$ olmak üzere, çift sınıfların tek adımlı Collatz görüntüleri aşağıdaki gibidir:

1. **$G_2$ ($6n+2$) Sınıfı (Slayt 4):**
   $$C(6n + 2) = \frac{6n + 2}{2} = 3n + 1 = \begin{cases} 6k + 1 = 6\left(\dfrac{n}{2}\right) + 1 \in G_1, & n = 2k \text{ (çift halka)}, \\[8pt] 6k + 4 = 6\left(\dfrac{n-1}{2}\right) + 4 \in G_4, & n = 2k + 1 \text{ (tek halka)}. \end{cases}$$

2. **$G_4$ ($6n+4$) Sınıfı (Slayt 5):**
   $$C(6n + 4) = \frac{6n + 4}{2} = 3n + 2 = \begin{cases} 6k + 2 = 6\left(\dfrac{n}{2}\right) + 2 \in G_2, & n = 2k \text{ (çift halka)}, \\[8pt] 6k + 5 = 6\left(\dfrac{n-1}{2}\right) + 5 \in G_5, & n = 2k + 1 \text{ (tek halka)}. \end{cases}$$

3. **$G_6$ ($6n+6$) Sınıfı (Slayt 6):**
   $$C(6n + 6) = \frac{6n + 6}{2} = 3n + 3 = \begin{cases} 6k + 3 = 6\left(\dfrac{n}{2}\right) + 3 \in G_3, & n = 2k \text{ (çift halka)}, \\[8pt] 6k + 6 = 6\left(\dfrac{n-1}{2}\right) + 6 \in G_6, & n = 2k + 1 \text{ (tek halka)}. \end{cases}$$

#### Kanıt
Üç durumun her birinde $n = 2k$ ve $n = 2k+1$ koyularak doğrudan cebirsel özdeşlik elde edilir:
- $3(2k) + 1 = 6k + 1$ ve $3(2k+1) + 1 = 6k + 4$;
- $3(2k) + 2 = 6k + 2$ ve $3(2k+1) + 2 = 6k + 5$;
- $3(2k) + 3 = 6k + 3$ ve $3(2k+1) + 3 = 6k + 6$.

Ayrıca her $n \ge 1$ için yeni halka indeksi $k = \lfloor n/2 \rfloor < n$ olup ($n=0$ durumunda $k=0$, fakat $6(0)+6 \to 6(0)+3$, $6(0)+4 \to 6(0)+2$, $6(0)+2 \to 6(0)+1$ ile ışın indeksi yarıya iner), her çift adımda halka indeksi merkeze doğru kesin olarak daralır. $\blacksquare$

---

### Önerme 3.2 (Çift Alt-Grafının Yapısı ve Tek Sınıflara Çıkış Kapıları — Slayt 7, 8, 9)
Teorem 3.1'den çift sınıflar arasındaki iç geçişler ve tek sınıflara çıkışlar için şu iki yapısal özellik doğar:

1. **Çiftler Arası İç Dinamik (Slayt 7):**
   - $G_2$ ve $G_4$ sınıfları yalnızca birbirleri arasında geçiş yapabilir ($G_4(2k) \to G_2(k)$ ve $G_2(2k+1) \to G_4(k)$).
   - $G_6$ sınıfı çift kalabildiği sürece yalnızca kendi içine ($G_6(2k+1) \to G_6(k)$) büzülür; $G_2 \cup G_4$ ile $G_6$ arasında **hiçbir yönde geçiş yoktur**.
2. **Tek Sınıflara Ayrık Çıkış Kapıları (Slayt 8–9):**
   Her çift sınıf tam olarak bir tek sınıfa çıkış yapar (birebir eşleşme):
   $$G_2 \xrightarrow{n=2k} G_1, \qquad G_4 \xrightarrow{n=2k+1} G_5, \qquad G_6 \xrightarrow{n=2k} G_3.$$
3. **$G_6$'dan Sonlu Adımda Kesin Çıkış:** Herhangi bir $x_0 = 6n_0 + 6 \in G_6$ sayısının yörüngesi $G_6$ içinde sonsuza dek kalamaz. İkili gösterimde $n_0 + 1 = 2^r \cdot u$ ($u$ tek pozitif tam sayı, $r = \nu_2(n_0 + 1) \ge 1$) yazılırsa, ardışık $n \mapsto (n-1)/2$ dönüşümü $n + 1 \mapsto (n+1)/2$ olduğundan, tam olarak $r - 1$ kez $G_6$ içinde kalıp $r$-inci adımda çift katman indeksli $n_{r-1} = u - 1$ üzerinden $G_3\big(\frac{u-1}{2}\big)$ sınıfına çıkar.

---

## Bölüm 4. Tek Sınıfların Evrensel $G_4$ Hunileme Yasası (Slayt 10–12)

Sunumun en merkezi cebirsel bulgularından biri (Slayt 10, 11, 12), üç tek kalan sınıfının tamamının ($G_1, G_3, G_5$) $3x+1$ dönüşümü altında **tek bir çift sınıfta — $G_4$ ($6k+4$) sınıfında — toplanmasıdır**.

### Teorem 4.1 ($G_4$ Evrensel Kapı ve Mod 3 Katman Parçalanışı Teoremi — Slayt 10, 11, 12)
Her $n \in \mathbb{N}_0$ için üç tek sınıfın $C(x) = 3x + 1$ görüntüleri daima $G_4$ sınıfındadır ve hedef halka indeksi $k$'nın $\pmod 3$ kalan sınıflarına göre $G_4$'ü ayrık olarak örter:

1. **$G_1$ ($6n+1$) Sınıfı (Slayt 10):**
   $$C(6n + 1) = 3(6n + 1) + 1 = 18n + 4 = 6(3n) + 4 \in G_4, \qquad k = 3n \in \{0, 3, 6, 9, \dots\}.$$
2. **$G_3$ ($6n+3$) Sınıfı (Slayt 11):**
   $$C(6n + 3) = 3(6n + 3) + 1 = 18n + 10 = 6(3n + 1) + 4 \in G_4, \qquad k = 3n + 1 \in \{1, 4, 7, 10, \dots\}.$$
3. **$G_5$ ($6n+5$) Sınıfı (Slayt 12):**
   $$C(6n + 5) = 3(6n + 5) + 1 = 18n + 16 = 6(3n + 2) + 4 \in G_4, \qquad k = 3n + 2 \in \{2, 5, 8, 11, \dots\}.$$

#### Kanıt
Cebirsel açılımlar doğrudan $18n + 4 = 6(3n)+4$, $18n + 10 = 6(3n+1)+4$ ve $18n + 16 = 6(3n+2)+4$ eşitliklerini verir. Negatif olmayan tam sayılar kümesi $\pmod 3$'e göre
$$\mathbb{N}_0 = \{3n \mid n \in \mathbb{N}_0\} \;\sqcup\; \{3n+1 \mid n \in \mathbb{N}_0\} \;\sqcup\; \{3n+2 \mid n \in \mathbb{N}_0\}$$
biçiminde üç ayrık alt kümeye parçalandığından, $C|_{\mathbb{T}}: G_1 \sqcup G_3 \sqcup G_5 \to G_4$ kısıtlaması **birebir ve örtendir (bijeksiyon)**. Hiçbir tek sayı $G_2$ veya $G_6$ sınıfına geçemez. $\blacksquare$

---

## Bölüm 5. Birleşik Mod 6 Durum Geçiş Otomatı ve Bölüm Grafı (Slayt 13–16)

Teorem 3.1 ve Teorem 4.1 birleştirildiğinde, tüm pozitif tam sayılar üzerindeki Collatz dinamiği 6 durumlu kapalı bir yönlü grafa (Durum Geçiş Otomatı) dönüşür (Slayt 13 ve Slayt 14).

```mermaid
flowchart TD
    subgraph Transient ["Geçici (Transient) 3'ün Katları Bölgesi"]
        G6["G6: 6n + 6 (Çift)"]
        G3["G3: 6n + 3 (Tek)"]
        G6 -->|"n = 2m+1 (tek)<br/>m = (n-1)/2"| G6
        G6 -->|"n = 2m (çift)<br/>m = n/2"| G3
    end

    subgraph Core ["Çekirdek (Recurrent) Yakınsama Otomatı"]
        G4["G4: 6k + 4 (MERKEZ KAVŞAK)<br/>Gelen k ∈ {3n, 3n+1, 3n+2}"]
        G2["G2: 6n + 2 (Çift)"]
        G1["G1: 6n + 1 (Tek)"]
        G5["G5: 6n + 5 (Tek)"]

        G3 -->|"3x+1<br/>k = 3n + 1"| G4
        G4 -->|"k = 2m (çift)<br/>m = k/2"| G2
        G4 -->|"k = 2m+1 (tek)<br/>m = (k-1)/2"| G5
        G5 -->|"3x+1<br/>k' = 3m + 2"| G4
        G2 -->|"m = 2j+1 (tek)<br/>j = (m-1)/2"| G4
        G2 -->|"m = 2j (çift)<br/>j = m/2"| G1
        G1 -->|"3x+1<br/>k' = 3j"| G4
    end

    style G4 fill:#d0e2f5,stroke:#2b5c8f,stroke-width:2px,color:#000
    style G2 fill:#e8f1fa,stroke:#42719B,color:#000
    style G6 fill:#f2f2f2,stroke:#888888,color:#000
    style G3 fill:#fce8d8,stroke:#AC5B23,color:#000
    style G1 fill:#fce8d8,stroke:#AC5B23,color:#000
    style G5 fill:#fce8d8,stroke:#AC5B23,color:#000
```

### Teorem 5.1 ($3$'ün Katlarının Kalıcı Elenmesi ve $G_4$ Merkezli Çekirdek Otomat — Slayt 13 & 14)
Collatz dinamik sisteminde aşağıdaki yapısal özellikler kesin olarak sağlanır:

1. **$G_6 \cup G_3$ Bölgesinin Kalıcı Terki (Geçicilik / Transience):** $G_6$ dışarıdan hiçbir sınıf tarafından ziyaret edilmez ($\text{giriş-derecesi}_{\neq G_6}(G_6) = 0$); $G_3$ ise yalnızca $G_6$'dan giriş alır. Dolayısıyla başlangıç noktası $x_0 \in G_6 \cup G_3$ olan her yörünge sonlu sayıda ($r + 1 = \nu_2(n_0+1) + 1$ veya $1$) adımda $G_4$ merkez düğümüne girer ve bir daha **asla** $3$'ün katı olan $G_6$ veya $G_3$ sınıflarına dönemez.
2. **$G_4$ Evrensel Kavşak Özelliği (Dominator Node):** Sistemdeki **her** sonsuz Collatz yörüngesi $G_4$ ($6k+4$) sınıfından sonsuz kez geçmek zorundadır. Çekirdek alt-graf $\{G_4, G_2, G_1, G_5\}$ içinde $G_4$ silindiğinde geriye kalan $\{G_2, G_1, G_5\}$ alt-grafı yönlü çevrim içermez (DAG: yalnızca $G_2 \to G_1$ kenarı kalır). Dolayısıyla $G_4$'ten geçmeyen hiçbir Collatz döngüsü var olamaz.

#### Kanıt
1. Önerme 3.2(3) gereği her $x_0 \in G_6$ sonlu adımda $G_3$'e, Teorem 4.1(2) gereği her $y \in G_3$ tek adımda $G_4$'e geçer. Teorem 3.1 ve Teorem 4.1'deki tüm hedef sınıfların listesi incelendiğinde, $\{G_1, G_2, G_4, G_5\}$ kümesinin görüntü kümesi yine $\{G_1, G_2, G_4, G_5\}$ içindedir (kapalı alt sistem). Bu nedenle $G_4$'e ulaşan hiçbir yörünge tekrar $G_3$ veya $G_6$'ya giremez.
2. $\{G_1, G_2, G_4, G_5\}$ üzerindeki yönlü kenarlar yalnızca $G_4 \to G_2$, $G_4 \to G_5$, $G_5 \to G_4$, $G_2 \to G_4$, $G_2 \to G_1$ ve $G_1 \to G_4$'tür. $G_4$ düğümü çıkarıldığında tek kenar $G_2 \to G_1$ olduğundan kapalı hiçbir yürüyüş bulunmaz; yani her kapalı çevrim $G_4$'ü kesmek zorundadır. $\blacksquare$

---

### Tablo 5.1: Slayt 14'teki Tam Parametre ve Katman İndeksi Geçiş Tablosu

Slayt 14, merkez düğüm $G_4(k)$ üzerindeki gelen indeksleri ($k \in \{3n, 3n+1, 3n+2\}$) ve çıkan parite dallarını ($k = 2m$ çift veya $k = 2m+1$ tek) tek bir cebirsel tabloda birleştirir:

| Başlangıç Sınıfı | Sayı Formu | Koşul / Parite | İşlem | Hedef Sınıf ve Yeni Katman İndeksi |
| :--------------: | :--------: | :------------: | :---: | :--------------------------------: |
| **$G_1$** | $6n + 1$ | Her $n \in \mathbb{N}_0$ | $3x+1$ | $G_4(k)$, $\quad k = 3n$ |
| **$G_3$** | $6n + 3$ | Her $n \in \mathbb{N}_0$ | $3x+1$ | $G_4(k)$, $\quad k = 3n + 1$ |
| **$G_5$** | $6n + 5$ | Her $n \in \mathbb{N}_0$ | $3x+1$ | $G_4(k)$, $\quad k = 3n + 2$ |
| **$G_4$** | $6n + 4$ | $n = 2k$ (çift) | $x/2$ | $G_2(k)$, $\quad k = n/2$ |
| **$G_4$** | $6n + 4$ | $n = 2k+1$ (tek) | $x/2$ | $G_5(k)$, $\quad k = (n-1)/2$ |
| **$G_2$** | $6n + 2$ | $n = 2k$ (çift) | $x/2$ | $G_1(k)$, $\quad k = n/2$ |
| **$G_2$** | $6n + 2$ | $n = 2k+1$ (tek) | $x/2$ | $G_4(k)$, $\quad k = (n-1)/2$ |
| **$G_6$** | $6n + 6$ | $n = 2k$ (çift) | $x/2$ | $G_3(k)$, $\quad k = n/2$ |
| **$G_6$** | $6n + 6$ | $n = 2k+1$ (tek) | $x/2$ | $G_6(k)$, $\quad k = (n-1)/2$ |

---

### Önerme 5.2 (Temel Halka $n = 0$ İzdüşümü ve Bölüm Grafı Döngüsü — Slayt 15)
Halka indeksi $n = 0$ temel katmanına ($\{1, 2, 3, 4, 5, 6\}$ altıgenine) kısıtlandığında veya Mod 6 bölüm grafında $n=0$ (çift katman) dalları izlendiğinde sistemin geçişleri:

- $6 \to 3 \to 4$ (yani $G_6(0) \to G_3(0) \to G_4(1) \equiv 4 \pmod 6$),
- $5 \to 4$ (yani $G_5(0) \to G_4(2) \equiv 4 \pmod 6$),
- $4 \to 2 \to 1 \to 4$ (yani $G_4(0) \to G_2(0) \to G_1(0) \to G_4(0)$)

olup $n = 0$ temel halkasında kapalı kalan **tek** yörünge trivial Collatz döngüsü $(4 \to 2 \to 1 \to 4)$'tür.

#### Kanıt
$G_4(k) \to G_2(k/2) \to G_1(k/4) \to G_4(3k/4)$ temel çevriminde halka indeksinin değişmeden aynı halkada ($k = 3k/4$) kalabilmesi için gerek ve yeter koşul $k = 0$ olmasıdır. $k = 0$ değeri ise tam olarak $x = 6(0)+4 = 4 \to 6(0)+2 = 2 \to 6(0)+1 = 1 \to 4$ döngüsüne karşılık gelir. $\blacksquare$

---

### Bölüm 5.3. Eşmerkezli Halkalar Dinamik Görselleştirme Modeli (Slayt 16)

Slayt 16'da yer alan `p5.js` simülasyonu, Bölüm 2–5'te kurulan matematiksel yapıyı düzlemde kutupsal koordinatlara gömer:
- Toplam $M = 100$ eşmerkezli çember ve çember başına $6$ kutu olmak üzere $1 \le x \le 600$ tam sayıları,
  $$n = \left\lfloor \frac{x - 1}{6} \right\rfloor, \qquad l = (x - 1) \bmod 6, \qquad R(x) = R_0 (n + 1), \qquad \theta(x) = -\frac{\pi}{2} + l \cdot \frac{2\pi}{6}$$
  konumlarına yerleştirilir (`getNumberPos(x)`).
- Her sayı $x$ için kuadratik Bézier eğrileriyle $x \to C(x)$ yönlü okları grup rengine ($G_1$: kırmızı, $G_2$: yeşil, $G_3$: mavi, $G_4$: turuncu, $G_5$: mor, $G_6$: camgöbeği) göre çizilir ve bir kutunun üzerine gelindiğinde (`while (i != 1)`) o sayıdan merkezdeki $1$ noktasına ($n=0, l=0$) inen tam yörünge izlenir. *(Not: Slayt 16'daki kodun genel çizim döngüsünde `i = 0` başlangıç değeri hariç tutularak `i = 1` değerinden başlatıldığında tüm statik oklar da bireysel yörünge izleyiciyle birebir aynı standart $C(i)$ geçişlerini çizer.)*

---

## Bölüm 6. $G_4$ Dönüş Operatörü ve Tam Yakınsama Açısından Matematiksel Değerlendirme

Akademik bir kanıtlama dokümanının bütünlüğü gereği, sunumdaki adımların **kesin olarak kanıtladığı teoremler** ile açık Collatz sanısının bu çerçevedeki **indirgenmiş eşdeğer formu** net biçimde ayrıştırılmalıdır:

### 6.1. Sunumdaki Adımlarla Kesin Olarak Kanıtlanan Sonuçlar
1. **Tam Yapısal İndirgeme:** Collatz problemi tüm $\mathbb{Z}^+$ üzerinden tek bir kalan sınıfına — **$G_4 = \{6k+4 \mid k \in \mathbb{N}_0\}$** — indirgenmiştir. Tüm $x \in \mathbb{Z}^+$ sayılarının $1$'e ulaşması ile her $k \in \mathbb{N}_0$ indeksinin $G_4 \to \dots \to G_4$ dönüşleri altında $k = 0$'a ulaşması **matematiksel olarak tamamen eşdeğerdir**.
2. **Üçün Katlarının ($G_3 \cup G_6$) Elenmesi:** Tüm tam sayıların üçte birini oluşturan $G_3 \cup G_6$ kümesi hiçbir döngü barındıramaz ve sonlu adımda kesin olarak $G_4$'e yutulur.
3. **Sabit Halka Tekliği:** $G_4 \to G_2 \to G_1 \to G_4$ tek-dönüş çevriminin sabit noktası yalnızca $k = 0$ ($4 \to 2 \to 1 \to 4$)'dır.

### 6.2. $G_4$ İlk-Dönüş Fonksiyonu (First-Return Map) ve Açık Yakınsama Koşulu
Teorem 5.1 uyarınca her yörünge $G_4(k)$ üzerinden geçtiğinden, $G_4$'ten ayrılıp tekrar $G_4$'e ilk kez dönene kadar geçen adımlar birleştirildiğinde halka indeksi $k \in \mathbb{N}_0$ üzerinde **İlk-Dönüş Operatörü** $\Phi: \mathbb{N}_0 \to \mathbb{N}_0$ elde edilir ($k$'nın $\bmod 4$ kalanına göre):

1. **$k = 4j$ ($k \equiv 0 \pmod 4$):**
   $$G_4(4j) \xrightarrow{/2} G_2(2j) \xrightarrow{/2} G_1(j) \xrightarrow{3x+1} G_4(3j) \implies \Phi(4j) = 3j \quad \left(\text{Oran: } \frac{3}{4} < 1,\text{ küçülme}\right).$$
2. **$k = 4j + 2$ ($k \equiv 2 \pmod 4$):**
   $$G_4(4j+2) \xrightarrow{/2} G_2(2j+1) \xrightarrow{/2} G_4(j) \implies \Phi(4j+2) = j \quad \left(\text{Oran: } \approx \frac{1}{4} < 1,\text{ güçlü küçülme}\right).$$
3. **$k = 2m + 1$ ($k \equiv 1, 3 \pmod 4$, tek katmanlar):**
   $$G_4(2m+1) \xrightarrow{/2} G_5(m) \xrightarrow{3x+1} G_4(3m+2) \implies \Phi(2m+1) = 3m + 2 = \frac{3k + 1}{2} \quad \left(\text{Oran: } \approx \frac{3}{2} > 1,\text{ büyüme}\right).$$

Özetle, sunumda inşa edilen Mod 6 durum otomatı tüm Collatz problemini tek bir özlü dinamik sisteme indirger:

$$\Phi(k) = \begin{cases} \dfrac{3k}{4}, & k \equiv 0 \pmod 4, \\[6pt] \dfrac{k - 2}{4}, & k \equiv 2 \pmod 4, \\[6pt] \dfrac{3k + 1}{2}, & k \equiv 1 \pmod 2. \end{cases}$$

- Mod 6 **bölüm grafı** düzeyinde tüm sınıflar $G_4$ kapısında birleşip $G_4 \to G_2 \to G_1 \to G_4$ çevrimine kapanmaktadır.
- Sezgisel/olasılıksal düzeyde $\Phi$'nin dört $\pmod 4$ kolunun geometrik ortalama çarpanı
  $$\left(\frac{3}{4} \cdot \frac{1}{4} \cdot \frac{3}{2} \cdot \frac{3}{2}\right)^{1/4} = \left(\frac{27}{64}\right)^{1/4} = \frac{3^{3/4}}{2^{3/2}} \approx 0.8059 < 1$$
  olduğundan yörüngeler ortalama olarak merkeze ($k=0$, yani $4 \to 2 \to 1$) büzülür.
- Tam $\mathbb{Z}^+$ üzerinde istisnasız (deterministik) bir kanıtın tamamlanması için ise, $\Phi(2m+1) = \frac{3k+1}{2}$ genişleme dalı ile $\frac{3k}{4}$ ve $\frac{k-2}{4}$ büzülme dallarının ardışık bileşkelerinin ($\Phi^{(t)}(k)$) hiçbir $k \ge 1$ için $k$'ya geri dönmediğinin ($\Phi^{(t)}(k) \neq k$) ve $\liminf_{t \to \infty} \Phi^{(t)}(k) = 0$ olduğunun gösterilmesi gerekmektedir.
