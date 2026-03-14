/* =============================================
   data.js – CalcuLearn
   Contenido del libro Cálculo Tomo I – Ron Larson
   ============================================= */

const CHAPTERS = [
  {
    id: "P",
    num: "P",
    title: "Preparación para el cálculo",
    color: "#9b59b6",
    sections: [
      {
        id: "P1", num: "P.1", title: "Gráficas y modelos",
        icon: "📉",
        summary: `Las gráficas son representaciones visuales de ecuaciones en el plano cartesiano. Incluyen interceptos, simetría, distancia y la ecuación del círculo.`,
        content: `
<h4>El plano cartesiano</h4>
<p>El <strong>plano cartesiano</strong> (o plano xy) está formado por dos rectas numéricas perpendiculares que se intersectan en el <strong>origen</strong> (0,0). Divide al plano en cuatro <strong>cuadrantes</strong>:</p>
<ul>
  <li><strong>Cuadrante I</strong>: $x>0,\\ y>0$</li>
  <li><strong>Cuadrante II</strong>: $x<0,\\ y>0$</li>
  <li><strong>Cuadrante III</strong>: $x<0,\\ y<0$</li>
  <li><strong>Cuadrante IV</strong>: $x>0,\\ y<0$</li>
</ul>

<h4>Fórmula de la distancia</h4>
<p>Se deriva del <strong>Teorema de Pitágoras</strong>. Si $A=(x_1,y_1)$ y $B=(x_2,y_2)$:</p>
<p>$$d(A,B) = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$$</p>
<p><strong>Ejemplo:</strong> Distancia de $(1,2)$ a $(5,5)$: $d=\\sqrt{16+9}=\\sqrt{25}=5$.</p>

<h4>Fórmula del punto medio</h4>
<p>El punto medio de un segmento es el promedio de sus coordenadas:</p>
<p>$$M = \\left(\\frac{x_1+x_2}{2},\\; \\frac{y_1+y_2}{2}\\right)$$</p>
<p><strong>Ejemplo:</strong> Punto medio de $(0,0)$ y $(6,4)$: $M=(3,2)$.</p>

<h4>Interceptos de una gráfica</h4>
<ul>
  <li><strong>Intercepto en x</strong>: puntos donde la curva corta al eje $x$. Se obtienen haciendo $y=0$ y resolviendo.</li>
  <li><strong>Intercepto en y</strong>: puntos donde la curva corta al eje $y$. Se obtienen haciendo $x=0$.</li>
</ul>
<p><strong>Ejemplo:</strong> Para $y=x^2-4$: interceptos en $x$ → $x^2=4$ → $x=\\pm2$; intercepto en $y$ → $y=-4$.</p>

<h4>Simetría de una gráfica</h4>
<table style="width:100%;border-collapse:collapse;font-size:.88rem;margin:.75rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.4rem .6rem;text-align:left">Tipo</th><th style="padding:.4rem .6rem;text-align:left">Prueba algebraica</th><th style="padding:.4rem .6rem;text-align:left">Ejemplo</th></tr>
  <tr><td style="padding:.4rem .6rem">Eje $y$</td><td style="padding:.4rem .6rem">Sustituir $x\\to -x$ → ecuación idéntica</td><td style="padding:.4rem .6rem">$y=x^2$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.4rem .6rem">Eje $x$</td><td style="padding:.4rem .6rem">Sustituir $y\\to -y$ → ecuación idéntica</td><td style="padding:.4rem .6rem">$x=y^2$</td></tr>
  <tr><td style="padding:.4rem .6rem">Origen</td><td style="padding:.4rem .6rem">Sustituir $x\\to -x$ y $y\\to -y$ → idéntica</td><td style="padding:.4rem .6rem">$y=x^3$</td></tr>
</table>

<h4>Ecuación del círculo</h4>
<p>Centro $(h,k)$ y radio $r$:</p>
<p>$$(x-h)^2+(y-k)^2=r^2$$</p>
<p>Un círculo centrado en el origen tiene ecuación $x^2+y^2=r^2$.</p>
<p><strong>Error común:</strong> confundir $(x-h)^2+(y-k)^2=r^2$ con $r$ (no $r^2$). El lado derecho siempre es el radio <em>al cuadrado</em>.</p>`,
        exercises: [
          { q: "Encuentra los interceptos de $y = x^2 - 4$.", hint: "Haz y=0 para intercepto en x; haz x=0 para intercepto en y.", answer: "Interceptos en x: (−2, 0) y (2, 0). Intercepto en y: (0, −4)." },
          { q: "Calcula la distancia entre los puntos (1, 3) y (4, 7).", hint: "Usa $d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$.", answer: "$d=\\sqrt{9+16}=\\sqrt{25}=5$" },
          { q: "¿La gráfica de $y = x^4 - 2x^2$ es simétrica respecto a qué eje?", hint: "Sustituye x por −x y analiza el resultado.", answer: "Es simétrica respecto al eje y (función par), ya que $f(-x)=(-x)^4-2(-x)^2=x^4-2x^2=f(x)$." }
        ]
      },
      {
        id: "P2", num: "P.2", title: "Modelos lineales y razones de cambio",
        icon: "📏",
        summary: `Las rectas son los modelos matemáticos más simples. La pendiente mide la razón de cambio.`,
        content: `
<h4>La pendiente como razón de cambio</h4>
<p>La <strong>pendiente</strong> $m$ de una recta que pasa por $(x_1,y_1)$ y $(x_2,y_2)$ es:</p>
<p>$$m = \\frac{\\Delta y}{\\Delta x} = \\frac{y_2-y_1}{x_2-x_1}$$</p>
<p>Mide cuántas unidades sube (o baja) $y$ por cada unidad que avanza $x$. Interpretación práctica: si la temperatura sube 3°C por cada kilómetro de altitud, la pendiente es $m=-3$.</p>
<ul>
  <li>$m>0$: recta creciente.</li>
  <li>$m<0$: recta decreciente.</li>
  <li>$m=0$: recta horizontal (función constante).</li>
  <li>$m$ indefinida: recta vertical (no es función).</li>
</ul>

<h4>Formas de la ecuación de la recta</h4>
<table style="width:100%;border-collapse:collapse;font-size:.88rem;margin:.75rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.4rem .6rem;text-align:left">Forma</th><th style="padding:.4rem .6rem;text-align:left">Ecuación</th><th style="padding:.4rem .6rem;text-align:left">Cuándo usarla</th></tr>
  <tr><td style="padding:.4rem .6rem">Punto-pendiente</td><td style="padding:.4rem .6rem">$y-y_1=m(x-x_1)$</td><td style="padding:.4rem .6rem">Conoces un punto y la pendiente</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.4rem .6rem">Pendiente-intercepto</td><td style="padding:.4rem .6rem">$y=mx+b$</td><td style="padding:.4rem .6rem">Forma estándar para graficar</td></tr>
  <tr><td style="padding:.4rem .6rem">General</td><td style="padding:.4rem .6rem">$Ax+By+C=0$</td><td style="padding:.4rem .6rem">Incluye rectas verticales</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.4rem .6rem">Dos interceptos</td><td style="padding:.4rem .6rem">$\\frac{x}{a}+\\frac{y}{b}=1$</td><td style="padding:.4rem .6rem">Conoces los dos interceptos</td></tr>
</table>

<h4>Rectas paralelas y perpendiculares</h4>
<ul>
  <li><strong>Paralelas</strong>: $m_1 = m_2$ (misma pendiente, diferente intercepto). Ejemplo: $y=2x+1$ y $y=2x-3$.</li>
  <li><strong>Perpendiculares</strong>: $m_1 \\cdot m_2 = -1$, es decir $m_2 = -\\frac{1}{m_1}$ (pendientes recíprocas negativas). Ejemplo: $y=3x$ y $y=-\\frac{1}{3}x$.</li>
</ul>

<h4>Aplicaciones: modelos lineales</h4>
<p>Un modelo lineal tiene la forma $y=mx+b$ donde $m$ es la <strong>tasa de cambio constante</strong> y $b$ es el <strong>valor inicial</strong>. Ejemplo: si un taxi cobra $\\$2$ de base y $\\$0.50$ por km, el costo es $C=0.5d+2$.</p>`,
        exercises: [
          { q: "Encuentra la pendiente de la recta que pasa por (2, 1) y (5, 7).", hint: "$m=(y_2-y_1)/(x_2-x_1)$", answer: "$m=(7-1)/(5-2)=6/3=2$" },
          { q: "Escribe la ecuación de la recta con pendiente 3 que pasa por (1, −2).", hint: "Usa forma punto-pendiente.", answer: "$y-(-2)=3(x-1) \\Rightarrow y=3x-5$" },
          { q: "¿Son perpendiculares las rectas $y=\\frac{2}{3}x+1$ y $3x+2y=6$?", hint: "Convierte la segunda a forma $y=mx+b$ y multiplica las pendientes.", answer: "Segunda recta: $y=-\\frac{3}{2}x+3$, $m_2=-\\frac{3}{2}$. Producto: $\\frac{2}{3}\\cdot(-\\frac{3}{2})=-1$. Sí, son <strong>perpendiculares</strong>." },
          { q: "Una empresa tiene costos fijos de $\\$500$ y costos variables de $\\$12$ por unidad. Escribe el modelo de costo total $C$ en función de unidades $u$ producidas.", hint: "Identifica el valor inicial y la tasa de cambio.", answer: "$C(u)=12u+500$. La pendiente 12 representa el costo por unidad adicional." }
        ]
      },
      {
        id: "P3", num: "P.3", title: "Funciones y sus gráficas",
        icon: "🔢",
        summary: `Una función asigna a cada valor de entrada exactamente un valor de salida. Incluye dominio, rango, clasificación y transformaciones.`,
        content: `
<h4>Definición formal de función</h4>
<p>Una <strong>función</strong> $f$ de $A$ en $B$ es una regla que asigna a cada elemento $x\\in A$ exactamente un elemento $f(x)\\in B$.</p>
<ul>
  <li><strong>Dominio</strong> ($A$): conjunto de entradas válidas.</li>
  <li><strong>Rango / Imagen</strong>: subconjunto de $B$ que realmente toma $f$.</li>
  <li><strong>Codominio</strong> ($B$): conjunto al que apuntan las salidas.</li>
</ul>

<h4>Restricciones naturales del dominio</h4>
<table style="width:100%;border-collapse:collapse;font-size:.88rem;margin:.75rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.4rem .6rem;text-align:left">Expresión</th><th style="padding:.4rem .6rem;text-align:left">Restricción</th><th style="padding:.4rem .6rem;text-align:left">Ejemplo</th></tr>
  <tr><td style="padding:.4rem .6rem">$\\sqrt{g(x)}$</td><td style="padding:.4rem .6rem">$g(x)\\geq 0$</td><td style="padding:.4rem .6rem">$\\sqrt{x-3}$: $x\\geq 3$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.4rem .6rem">$\\frac{1}{g(x)}$</td><td style="padding:.4rem .6rem">$g(x)\\neq 0$</td><td style="padding:.4rem .6rem">$\\frac{1}{x-2}$: $x\\neq 2$</td></tr>
  <tr><td style="padding:.4rem .6rem">$\\ln(g(x))$</td><td style="padding:.4rem .6rem">$g(x)>0$</td><td style="padding:.4rem .6rem">$\\ln(x+1)$: $x>-1$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.4rem .6rem">$\\sqrt[n]{g(x)}$, $n$ par</td><td style="padding:.4rem .6rem">$g(x)\\geq 0$</td><td style="padding:.4rem .6rem">$\\sqrt[4]{1-x^2}$: $-1\\leq x\\leq 1$</td></tr>
</table>

<h4>Prueba de la recta vertical</h4>
<p>Una curva en el plano es la gráfica de una función si y solo si <strong>ninguna recta vertical</strong> la intersecta en más de un punto.  
Ejemplo: la circunferencia $x^2+y^2=1$ NO es función porque la recta $x=0$ la corta en $(0,1)$ y $(0,-1)$.</p>

<h4>Funciones pares e impares</h4>
<ul>
  <li><strong>Par</strong>: $f(-x)=f(x)$ para todo $x$. Gráfica simétrica al eje $y$. Ejemplos: $x^2, x^4, \\cos x$.</li>
  <li><strong>Impar</strong>: $f(-x)=-f(x)$ para todo $x$. Gráfica simétrica al origen. Ejemplos: $x^3, x^5, \\sin x, \\tan x$.</li>
  <li><strong>Ninguna</strong>: si no cumple ninguna de las anteriores. Ejemplo: $f(x)=x^2+x$.</li>
</ul>

<h4>Transformaciones de funciones</h4>
<p>Partiendo de la función base $y=f(x)$:</p>
<table style="width:100%;border-collapse:collapse;font-size:.88rem;margin:.75rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.4rem .6rem;text-align:left">Transformación</th><th style="padding:.4rem .6rem;text-align:left">Ecuación</th><th style="padding:.4rem .6rem;text-align:left">Efecto</th></tr>
  <tr><td style="padding:.4rem .6rem">Traslación vertical</td><td style="padding:.4rem .6rem">$y=f(x)+k$</td><td style="padding:.4rem .6rem">Sube $k$ unidades ($k>0$) o baja ($k<0$)</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.4rem .6rem">Traslación horizontal</td><td style="padding:.4rem .6rem">$y=f(x-h)$</td><td style="padding:.4rem .6rem">Desplaza derecha $h$ unidades ($h>0$)</td></tr>
  <tr><td style="padding:.4rem .6rem">Reflexión eje $x$</td><td style="padding:.4rem .6rem">$y=-f(x)$</td><td style="padding:.4rem .6rem">Voltea verticalmente</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.4rem .6rem">Reflexión eje $y$</td><td style="padding:.4rem .6rem">$y=f(-x)$</td><td style="padding:.4rem .6rem">Voltea horizontalmente</td></tr>
  <tr><td style="padding:.4rem .6rem">Escala vertical</td><td style="padding:.4rem .6rem">$y=c\\cdot f(x)$</td><td style="padding:.4rem .6rem">Estira ($c>1$) o comprime ($0<c<1$)</td></tr>
</table>

<h4>Composición de funciones</h4>
<p>$(f\\circ g)(x) = f(g(x))$. El dominio de $f\\circ g$ requiere que $x$ esté en el dominio de $g$ y que $g(x)$ esté en el dominio de $f$.</p>
<p><strong>Ejemplo:</strong> $f(x)=\\sqrt{x}$, $g(x)=x-1$. Entonces $(f\\circ g)(x)=\\sqrt{x-1}$, dominio: $x\\geq 1$.</p>`,
        exercises: [
          { q: "Determina el dominio de $f(x) = \\frac{\\sqrt{x+3}}{x^2 - 4}$.", hint: "Combina: raíz ≥ 0 y denominador ≠ 0.", answer: "$x+3\\geq 0\\Rightarrow x\\geq-3$; $x^2-4\\neq0\\Rightarrow x\\neq\\pm2$. Dominio: $[-3,\\infty)\\setminus\\{2\\}$." },
          { q: "¿Es par, impar o ninguna: $f(x)=x^3-x$?", hint: "Calcula $f(-x)$ y compara con $f(x)$ y $-f(x)$.", answer: "$f(-x)=-x^3+x=-(x^3-x)=-f(x)$. Es función <strong>impar</strong>." },
          { q: "Si $f(x)=x^2+1$ y $g(x)=\\sqrt{x}$, calcula $(f\\circ g)(x)$ y su dominio.", hint: "Sustituye $g(x)$ dentro de $f$.", answer: "$(f\\circ g)(x)=f(\\sqrt{x})=(\\sqrt{x})^2+1=x+1$. Dominio: $x\\geq 0$." },
          { q: "Describe las transformaciones de $y=-(x-2)^2+3$ respecto a $y=x^2$.", hint: "Identifica $h$, $k$, y el signo negativo.", answer: "Traslación 2 derecha, 3 arriba, reflexión respecto al eje $x$. Vértice en $(2,3)$, parábola abre hacia abajo." }
        ]
      },
      {
        id: "P4", num: "P.4", title: "Ajuste de modelos a colecciones de datos",
        icon: "📊",
        summary: `El ajuste de modelos busca la función que mejor describe un conjunto de datos usando mínimos cuadrados. El coeficiente r² mide la calidad del ajuste.`,
        content: `
<h4>¿Qué es el ajuste de modelos?</h4>
<p>Dado un conjunto de $n$ pares de datos $(x_1,y_1),\\ldots,(x_n,y_n)$, buscamos una función matemática $y=f(x)$ que los describa bien para predecir valores fuera del conjunto.</p>

<h4>Mínimos cuadrados lineales</h4>
<p>La <strong>recta de regresión</strong> $\\hat{y}=mx+b$ minimiza la suma $S=\\sum_{i=1}^n(y_i-\\hat{y}_i)^2$. Las fórmulas son:</p>
<p>$$m=\\frac{n\\sum x_iy_i - \\left(\\sum x_i\\right)\\left(\\sum y_i\\right)}{n\\sum x_i^2-\\left(\\sum x_i\\right)^2} \\qquad b=\\bar{y}-m\\bar{x}$$</p>
<p>donde $\\bar{x}=\\frac{\\sum x_i}{n}$ y $\\bar{y}=\\frac{\\sum y_i}{n}$ son las medias.</p>

<h4>Coeficiente de correlación $r$</h4>
<p>Mide la fuerza y dirección de la relación lineal: $-1\\leq r\\leq 1$.</p>
<ul>
  <li>$r\\approx 1$: correlación positiva fuerte.</li>
  <li>$r\\approx -1$: correlación negativa fuerte.</li>
  <li>$r\\approx 0$: poca o ninguna correlación lineal.</li>
</ul>
<p>El <strong>coeficiente de determinación</strong> $r^2$ indica qué porcentaje de la variación en $y$ es explicado por el modelo. $r^2=0.95$ significa que el modelo explica el 95% de la variación.</p>

<h4>Modelos no lineales</h4>
<table style="width:100%;border-collapse:collapse;font-size:.88rem;margin:.75rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.4rem .6rem;text-align:left">Tipo</th><th style="padding:.4rem .6rem;text-align:left">Forma</th><th style="padding:.4rem .6rem;text-align:left">Cuándo usarlo</th></tr>
  <tr><td style="padding:.4rem .6rem">Cuadrático</td><td style="padding:.4rem .6rem">$y=ax^2+bx+c$</td><td style="padding:.4rem .6rem">Datos con forma de parábola</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.4rem .6rem">Exponencial</td><td style="padding:.4rem .6rem">$y=ae^{bx}$</td><td style="padding:.4rem .6rem">Crecimiento/decrecimiento rápido</td></tr>
  <tr><td style="padding:.4rem .6rem">Logarítmico</td><td style="padding:.4rem .6rem">$y=a\\ln x+b$</td><td style="padding:.4rem .6rem">Crecimiento que se aplana</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.4rem .6rem">Potencia</td><td style="padding:.4rem .6rem">$y=ax^b$</td><td style="padding:.4rem .6rem">Relaciones tipo ley de potencia</td></tr>
</table>`,
        exercises: [
          { q: "Dado los puntos (1,2),(2,4),(3,5),(4,4),(5,5), calcula $m$ y $b$ de la recta de regresión.", hint: "$n=5$, $\\sum x=15$, $\\sum y=20$, $\\sum xy=66$, $\\sum x^2=55$.", answer: "$m=\\frac{5(66)-15(20)}{5(55)-225}=\\frac{330-300}{275-225}=\\frac{30}{50}=0.6$; $b=4-0.6(3)=2.2$. Recta: $\\hat{y}=0.6x+2.2$." },
          { q: "¿Qué significa $r^2=0.87$ en el contexto del ajuste de un modelo?", hint: "Interpreta como porcentaje de variación explicada.", answer: "El modelo explica el <strong>87%</strong> de la variación en los datos. El 13% restante se debe a variación no modelada (residuos)." }
        ]
      }
    ]
  },
  {
    id: "1",
    num: "1",
    title: "Límites y sus propiedades",
    color: "#3498db",
    sections: [
      {
        id: "1_1", num: "1.1", title: "Una mirada previa al cálculo",
        icon: "👁️",
        summary: `El cálculo estudia el cambio y la acumulación. Se apoya en el concepto fundamental de límite.`,
        content: `
<h4>¿Qué es el cálculo?</h4>
<p>El Cálculo es la matemática del <strong>cambio y la acumulación</strong>. Se divide en dos grandes ramas:</p>
<ul>
  <li><strong>Cálculo diferencial</strong>: estudia tasas de cambio instantáneas — la <em>derivada</em> mide qué tan rápido cambia una cantidad.</li>
  <li><strong>Cálculo integral</strong>: estudia acumulación y áreas — la <em>integral</em> suma infinitos rectángulos infinitamente delgados.</li>
</ul>
<p>Ambas ramas están unidas por el <strong>Teorema Fundamental del Cálculo</strong>, uno de los resultados más potentes de las matemáticas.</p>

<h4>El problema de la recta tangente → Derivada</h4>
<p>Dada la curva $y=f(x)$, la pendiente de la <strong>secante</strong> entre $(c,f(c))$ y $(c+h,f(c+h))$ es:</p>
<p>$$m_{\\text{sec}} = \\frac{f(c+h)-f(c)}{h}$$</p>
<p>Cuando $h\\to 0$, la secante se convierte en la <strong>tangente</strong> y obtenemos la derivada $f'(c)$.</p>

<h4>El problema del área → Integral</h4>
<p>Para calcular el área bajo $y=f(x)$ en $[a,b]$, aproximamos con $n$ rectángulos de ancho $\\Delta x = \\frac{b-a}{n}$:</p>
<p>$$A \\approx \\sum_{k=1}^n f(x_k^*)\\Delta x$$</p>
<p>Cuando $n\\to\\infty$, la suma de Riemann converge a la integral definida $\\int_a^b f(x)\\,dx$.</p>

<h4>Por qué el límite es el concepto central</h4>
<p>Tanto la derivada como la integral se definen mediante un proceso límite. Sin el concepto de límite, el Cálculo no tiene fundamento riguroso.</p>`,
        exercises: []
      },
      {
        id: "1_2", num: "1.2", title: "Límites gráfica y numéricamente",
        icon: "🔍",
        summary: `Podemos estimar límites analizando valores de la función cerca del punto de interés.`,
        content: `
<h4>Intuición informal del límite</h4>
<p>$\\lim_{x\\to c}f(x)=L$ significa: podemos hacer que $f(x)$ esté tan cerca de $L$ como queramos, simplemente tomando $x$ suficientemente cerca de $c$ (pero $x\\neq c$).</p>
<p><strong>Clave</strong>: el límite describe el comportamiento de $f$ <em>cerca</em> de $c$, no <em>en</em> $c$. La función puede ni siquiera estar definida en $c$.</p>

<h4>Límites laterales</h4>
<ul>
  <li><strong>Límite izquierdo</strong>: $\\lim_{x\\to c^-}f(x)$ — $x$ se acerca a $c$ con $x<c$.</li>
  <li><strong>Límite derecho</strong>: $\\lim_{x\\to c^+}f(x)$ — $x$ se acerca a $c$ con $x>c$.</li>
  <li><strong>Existencia bilateral</strong>: $\\lim_{x\\to c}f(x)$ existe $\\iff$ $\\lim_{x\\to c^-}f(x) = \\lim_{x\\to c^+}f(x) = L$.</li>
</ul>

<h4>Estimación numérica</h4>
<p>Para estimar $\\lim_{x\\to c}f(x)$, construimos una tabla con valores de $x$ cada vez más cercanos a $c$ (por ambos lados) y observamos hacia qué valor tiende $f(x)$.</p>
<p><strong>Ejemplo:</strong> estima $\\lim_{x\\to 0}\\frac{\\sin x}{x}$:</p>
<table style="width:60%;border-collapse:collapse;font-size:.86rem;margin:.6rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.3rem .5rem">$x$</th><th style="padding:.3rem .5rem">$\\sin x/x$</th></tr>
  <tr><td style="padding:.3rem .5rem">±0.1</td><td style="padding:.3rem .5rem">0.9983</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.3rem .5rem">±0.01</td><td style="padding:.3rem .5rem">0.99998</td></tr>
  <tr><td style="padding:.3rem .5rem">±0.001</td><td style="padding:.3rem .5rem">0.9999998</td></tr>
</table>
<p>El límite es $1$.</p>

<h4>Cuándo el límite NO existe</h4>
<ul>
  <li>Los límites laterales son distintos (función a trozos con salto).</li>
  <li>La función oscila infinitamente (ej.: $\\sin(1/x)$ cuando $x\\to 0$).</li>
  <li>La función crece sin límite ($1/x^2$ cuando $x\\to 0$).</li>
</ul>`,
        exercises: [
          { q: "Estima numéricamente $\\lim_{x \\to 2} \\frac{x^2-4}{x-2}$.", hint: "Evalúa en x = 1.9, 1.99, 1.999, 2.001, 2.01, 2.1.", answer: "La tabla muestra que $f(x) \\to 4$. Analíticamente: $\\frac{x^2-4}{x-2}=x+2 \\xrightarrow{x\\to2} 4$." },
          { q: "Para $f(x)=\\begin{cases}x+1 & x<2\\\\ 3x-3 & x\\geq 2\\end{cases}$, ¿existe $\\lim_{x\\to 2}f(x)$?", hint: "Calcula el límite izquierdo y el derecho.", answer: "$\\lim_{x\\to2^-}=3$, $\\lim_{x\\to2^+}=3$. Sí, ambos límites laterales son iguales: el límite es $\\mathbf{3}$." }
        ]
      },
      {
        id: "1_3", num: "1.3", title: "Cálculo analítico de límites",
        icon: "🧮",
        summary: `Se pueden calcular límites usando propiedades algebraicas sin necesidad de tablas ni gráficas.`,
        content: `
<h4>Propiedades básicas de los límites</h4>
<p>Si $\\lim_{x\\to c}f(x)=L$ y $\\lim_{x\\to c}g(x)=M$, entonces:</p>
<table style="width:100%;border-collapse:collapse;font-size:.87rem;margin:.6rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.35rem .6rem;text-align:left">Propiedad</th><th style="padding:.35rem .6rem;text-align:left">Fórmula</th></tr>
  <tr><td style="padding:.35rem .6rem">Suma/Diferencia</td><td style="padding:.35rem .6rem">$\\lim[f\\pm g]=L\\pm M$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">Producto</td><td style="padding:.35rem .6rem">$\\lim[f\\cdot g]=L\\cdot M$</td></tr>
  <tr><td style="padding:.35rem .6rem">Cociente</td><td style="padding:.35rem .6rem">$\\lim[f/g]=L/M$ (si $M\\neq0$)</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">Potencia</td><td style="padding:.35rem .6rem">$\\lim[f^n]=L^n$</td></tr>
  <tr><td style="padding:.35rem .6rem">Raíz</td><td style="padding:.35rem .6rem">$\\lim\\sqrt[n]{f}=\\sqrt[n]{L}$ (si $L\\geq0$)</td></tr>
</table>

<h4>Técnicas para formas indeterminadas $0/0$</h4>
<ul>
  <li><strong>Factorización</strong>: Factoriza numerador y denominador para cancelar el factor común.  
    Ej.: $\\lim_{x\\to1}\\frac{x^2-1}{x-1}=\\lim_{x\\to1}\\frac{(x-1)(x+1)}{x-1}=\\lim_{x\\to1}(x+1)=2$</li>
  <li><strong>Racionalización</strong>: Multiplica por el conjugado cuando hay raíces.  
    Ej.: $\\lim_{x\\to0}\\frac{\\sqrt{x+1}-1}{x}=\\lim_{x\\to0}\\frac{x}{x(\\sqrt{x+1}+1)}=\\frac{1}{2}$</li>
  <li><strong>Identidades trigonométricas</strong>: Usa $\\sin^2\\theta+\\cos^2\\theta=1$ y similares.</li>
</ul>

<h4>Límites trigonométricos fundamentales</h4>
<p>$$\\lim_{x\\to0}\\frac{\\sin x}{x}=1 \\qquad \\lim_{x\\to0}\\frac{1-\\cos x}{x}=0$$</p>
<p>Derivados útiles: $\\lim_{x\\to0}\\frac{\\sin(ax)}{bx}=\\frac{a}{b}$ y $\\lim_{x\\to0}\\frac{\\tan x}{x}=1$.</p>

<h4>Teorema de la compresión (Sandwich)</h4>
<p>Si $g(x)\\leq f(x)\\leq h(x)$ cerca de $c$, y $\\lim g=\\lim h=L$, entonces $\\lim f=L$.</p>
<p>Uso clásico: $\\lim_{x\\to0}x^2\\sin(1/x)=0$, acotando $|x^2\\sin(1/x)|\\leq x^2\\to 0$.</p>`,
        exercises: [
          { q: "Calcula $\\lim_{x\\to 3}(2x^2-5x+1)$.", hint: "Sustitución directa (el polinomio es continuo).", answer: "$2(9)-5(3)+1=18-15+1=4$" },
          { q: "Calcula $\\lim_{x\\to 0}\\frac{\\sin(3x)}{x}$.", hint: "Escribe como $3\\cdot\\frac{\\sin(3x)}{3x}$ y usa el límite fundamental.", answer: "$3\\cdot\\lim_{u\\to 0}\\frac{\\sin u}{u}=3\\cdot 1=3$" },
          { q: "Calcula $\\lim_{x\\to4}\\frac{\\sqrt{x}-2}{x-4}$.", hint: "Multiplica por el conjugado $\\frac{\\sqrt{x}+2}{\\sqrt{x}+2}$.", answer: "$\\lim_{x\\to4}\\frac{x-4}{(x-4)(\\sqrt{x}+2)}=\\lim_{x\\to4}\\frac{1}{\\sqrt{x}+2}=\\frac{1}{4}$" },
          { q: "Calcula $\\lim_{x\\to0}\\frac{\\tan(5x)}{\\sin(3x)}$.", hint: "Escribe $\\tan= \\sin/\\cos$ y reorganiza para usar los límites fundamentales.", answer: "$\\lim\\frac{\\sin5x}{\\cos5x\\cdot\\sin3x}=\\lim\\frac{\\sin5x}{5x}\\cdot\\frac{3x}{\\sin3x}\\cdot\\frac{5}{3\\cos5x}=1\\cdot1\\cdot\\frac{5}{3}=\\frac{5}{3}$" }
        ]
      },
      {
        id: "1_4", num: "1.4", title: "Continuidad y límites laterales",
        icon: "〰️",
        summary: `Una función es continua en un punto si el límite existe, la función está definida y ambos coinciden.`,
        content: `
<h4>Definición de continuidad en un punto</h4>
<p>$f$ es <strong>continua en $c$</strong> si se cumplen las tres condiciones:</p>
<ol>
  <li>$f(c)$ está definida.</li>
  <li>$\\lim_{x\\to c}f(x)$ existe.</li>
  <li>$\\lim_{x\\to c}f(x) = f(c)$.</li>
</ol>
<p>Si falla cualquiera de las tres, hay una <strong>discontinuidad</strong> en $c$.</p>

<h4>Tipos de discontinuidad</h4>
<table style="width:100%;border-collapse:collapse;font-size:.87rem;margin:.6rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.35rem .6rem;text-align:left">Tipo</th><th style="padding:.35rem .6rem;text-align:left">Característica</th><th style="padding:.35rem .6rem;text-align:left">Ejemplo</th></tr>
  <tr><td style="padding:.35rem .6rem">Removible</td><td style="padding:.35rem .6rem">El límite existe pero $f(c)\\neq L$ o no está definida</td><td style="padding:.35rem .6rem">$\\frac{x^2-1}{x-1}$ en $x=1$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">De salto</td><td style="padding:.35rem .6rem">Los límites laterales existen pero $L^-\\neq L^+$</td><td style="padding:.35rem .6rem">$f(x)=\\begin{cases}1&x<0\\\\2&x\\geq0\\end{cases}$</td></tr>
  <tr><td style="padding:.35rem .6rem">Infinita</td><td style="padding:.35rem .6rem">La función crece sin cota ($|f(x)|\\to\\infty$)</td><td style="padding:.35rem .6rem">$1/x$ en $x=0$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">Oscilatoria</td><td style="padding:.35rem .6rem">El límite no existe por oscilación</td><td style="padding:.35rem .6rem">$\\sin(1/x)$ en $x=0$</td></tr>
</table>

<h4>Continuidad en un intervalo</h4>
<ul>
  <li><strong>Continua en $(a,b)$</strong>: continua en cada punto interior.</li>
  <li><strong>Continua en $[a,b]$</strong>: además, continua por la derecha en $a$ y por la izquierda en $b$.</li>
  <li>Polinomios, $\\sin x$, $\\cos x$, $e^x$ son <strong>continuas en todo $\\mathbb{R}$</strong>.</li>
  <li>Funciones racionales son continuas donde el denominador $\\neq 0$.</li>
</ul>

<h4>Teorema del Valor Intermedio (TVI)</h4>
<p>Si $f$ es <strong>continua</strong> en $[a,b]$ y $k$ es cualquier valor entre $f(a)$ y $f(b)$, entonces existe al menos un $c\\in(a,b)$ tal que $f(c)=k$.</p>
<p><strong>Aplicación práctica</strong>: Si $f(a)<0$ y $f(b)>0$, el TVI garantiza que $f$ tiene al menos un cero en $(a,b)$. Se usa para localizar raíces de ecuaciones.</p>`,
        exercises: [
          { q: "Determine si $f(x) = \\frac{x^2-1}{x-1}$ es continua en $x=1$.", hint: "Verifica las tres condiciones.", answer: "$f(1)$ no está definida (denominador cero). Tiene una discontinuidad <strong>removible</strong> en $x=1$. El límite es 2. Se puede hacer continua definiendo $f(1)=2$." },
          { q: "Use el TVI para mostrar que $x^3+x-1=0$ tiene solución en $(0,1)$.", hint: "Evalúa $f(0)$ y $f(1)$.", answer: "$f(0)=-1<0$ y $f(1)=1>0$. $f$ es continua (polinomio). Por el TVI, $\\exists c\\in(0,1)$ con $f(c)=0$." },
          { q: "Clasifica la discontinuidad de $g(x)=\\frac{|x|}{x}$ en $x=0$.", hint: "Calcula los límites laterales.", answer: "$\\lim_{x\\to0^+}g=1$, $\\lim_{x\\to0^-}g=-1$. Los límites son distintos: discontinuidad de <strong>salto</strong>." }
        ]
      },
      {
        id: "1_5", num: "1.5", title: "Límites infinitos",
        icon: "∞",
        summary: `Los límites infinitos describen el comportamiento de funciones cerca de asíntotas verticales.`,
        content: `
<h4>Límites que tienden a infinito</h4>
<p>Escribimos $\\lim_{x\\to c}f(x)=+\\infty$ cuando $f(x)$ puede hacerse tan grande como queramos tomando $x$ cerca de $c$. Análogamente para $-\\infty$.</p>
<p><strong>Importante</strong>: $\\infty$ no es un número real, es una forma de describir un comportamiento.</p>

<h4>Asíntotas verticales</h4>
<p>La recta $x=c$ es una <strong>asíntota vertical</strong> de $f$ si al menos uno de los cuatro límites laterales es $\\pm\\infty$:</p>
<p>$$\\lim_{x\\to c^+}f(x)=\\pm\\infty \\quad\\text{o}\\quad \\lim_{x\\to c^-}f(x)=\\pm\\infty$$</p>
<p><strong>Cómo encontrarlas</strong>: en una función racional $p(x)/q(x)$, busca los valores $c$ donde $q(c)=0$ y $p(c)\\neq0$. Los cancelados producen discontinuidades removibles, no asíntotas.</p>

<h4>Comportamiento del signo cerca de una asíntota</h4>
<p>Para $f(x)=\\frac{1}{x-2}$:</p>
<ul>
  <li>$x\\to 2^+$: $(x-2)>0$ pequeño, $f\\to+\\infty$.</li>
  <li>$x\\to 2^-$: $(x-2)<0$ pequeño, $f\\to-\\infty$.</li>
</ul>
<p>Analiza el signo del numerador y del denominador por separado para determinar $+\\infty$ o $-\\infty$.</p>

<h4>Límites al infinito y asíntotas horizontales</h4>
<p>$\\lim_{x\\to\\pm\\infty}f(x)=L$ describe el comportamiento de $f$ para $x$ muy grande. La recta $y=L$ es una <strong>asíntota horizontal</strong>.</p>
<p>Para funciones racionales $\\frac{p(x)}{q(x)}$ con grado $n$ del numerador y $m$ del denominador:</p>
<ul>
  <li>$n<m$: asíntota horizontal $y=0$.</li>
  <li>$n=m$: asíntota horizontal $y=\\frac{\\text{coef. líder de }p}{\\text{coef. líder de }q}$.</li>
  <li>$n>m$: no hay asíntota horizontal (pero puede haber asíntota oblicua).</li>
</ul>`,
        exercises: [
          { q: "Encuentra las asíntotas verticales de $f(x)=\\frac{1}{x^2-x-6}$.", hint: "Factoriza el denominador.", answer: "$x^2-x-6=(x-3)(x+2)=0 \\Rightarrow$ asíntotas en $x=3$ y $x=-2$ (numerador $\\neq0$ en ambas)." },
          { q: "Para $f(x)=\\frac{3x^2+1}{2x^2-5}$, halla las asíntotas horizontales.", hint: "Compara los grados del numerador y denominador.", answer: "Grados iguales (2). Asíntota horizontal: $y=\\frac{3}{2}$." },
          { q: "Determina el signo de $\\lim_{x\\to3^+}\\frac{x+1}{x^2-9}$.", hint: "Analiza el signo de numerador y denominador cuando $x\\to3^+$.", answer: "Numerador: $3+1=4>0$. Denominador: $(x-3)(x+3)\\to 0^+$ cuando $x\\to3^+$. Resultado: $+\\infty$." }
        ]
      }
    ]
  },
  {
    id: "2",
    num: "2",
    title: "Derivación",
    color: "#e74c3c",
    sections: [
      {
        id: "2_1", num: "2.1", title: "La derivada y la recta tangente",
        icon: "📐",
        summary: `La derivada es la tasa de cambio instantánea de una función en un punto.`,
        content: `
<h4>Definición formal de la derivada</h4>
<p>La <strong>derivada</strong> de $f$ en $x$ se define como:</p>
<p>$$f'(x)=\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}$$</p>
<p>Este límite, cuando existe, da la <em>tasa de cambio instantánea</em> de $f$ en $x$.</p>

<h4>Interpretaciones de la derivada</h4>
<ul>
  <li><strong>Geométrica</strong>: $f'(c)$ es la pendiente de la recta tangente a la curva en $(c, f(c))$.</li>
  <li><strong>Física</strong>: Si $s(t)$ es posición, entonces $s'(t)$ es la velocidad instantánea.</li>
  <li><strong>General</strong>: tasa de cambio instantánea de $f$ respecto a $x$.</li>
</ul>

<h4>Ecuación de la recta tangente</h4>
<p>Una vez calculada $f'(c)$, la tangente en $(c,f(c))$ es:</p>
<p>$$y - f(c) = f'(c)(x-c)$$</p>
<p>La <strong>recta normal</strong> (perpendicular a la tangente) tiene pendiente $-1/f'(c)$.</p>

<h4>Diferenciabilidad y continuidad</h4>
<ul>
  <li>Diferenciable $\\Rightarrow$ Continua (pero no viceversa).</li>
  <li>$f(x)=|x|$ es continua pero <strong>no diferenciable</strong> en $x=0$ (esquina).</li>
  <li>Otras situaciones que impiden diferenciabilidad: cúspides, puntos de tangente vertical.</li>
</ul>

<h4>Notaciones de la derivada</h4>
<p>$f'(x) = y' = \\frac{dy}{dx} = \\frac{d}{dx}[f(x)] = Df(x)$. Todas son equivalentes.</p>`,
        exercises: [
          { q: "Use la definición para hallar $f'(x)$ si $f(x)=x^2$.", hint: "$(x+h)^2 = x^2+2xh+h^2$", answer: "$f'(x)=\\lim_{h\\to 0}\\frac{(x+h)^2-x^2}{h}=\\lim_{h\\to 0}\\frac{2xh+h^2}{h}=\\lim_{h\\to0}(2x+h)=2x$" },
          { q: "Encuentra la recta tangente a $y=x^3$ en $(2,8)$.", hint: "Halla $f'(2)$ primero.", answer: "$f'(x)=3x^2$, $f'(2)=12$. Tangente: $y-8=12(x-2) \\Rightarrow y=12x-16$." },
          { q: "Usa la definición para derivar $f(x)=\\sqrt{x}$.", hint: "Multiplica por el conjugado $\\frac{\\sqrt{x+h}+\\sqrt{x}}{\\sqrt{x+h}+\\sqrt{x}}$.", answer: "$f'(x)=\\lim_{h\\to0}\\frac{\\sqrt{x+h}-\\sqrt{x}}{h}=\\lim_{h\\to0}\\frac{h}{h(\\sqrt{x+h}+\\sqrt{x})}=\\frac{1}{2\\sqrt{x}}$" }
        ]
      },
      {
        id: "2_2", num: "2.2", title: "Reglas básicas de derivación",
        icon: "⚙️",
        summary: `Las reglas de derivación permiten calcular derivadas sin recurrir a la definición.`,
        content: `
<h4>Reglas elementales de derivación</h4>
<table style="width:100%;border-collapse:collapse;font-size:.87rem;margin:.6rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.35rem .6rem;text-align:left">Regla</th><th style="padding:.35rem .6rem;text-align:left">Fórmula</th><th style="padding:.35rem .6rem;text-align:left">Ejemplo</th></tr>
  <tr><td style="padding:.35rem .6rem">Constante</td><td style="padding:.35rem .6rem">$\\frac{d}{dx}[c]=0$</td><td style="padding:.35rem .6rem">$\\frac{d}{dx}[7]=0$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">Potencia</td><td style="padding:.35rem .6rem">$\\frac{d}{dx}[x^n]=nx^{n-1}$</td><td style="padding:.35rem .6rem">$\\frac{d}{dx}[x^5]=5x^4$</td></tr>
  <tr><td style="padding:.35rem .6rem">Múltiplo const.</td><td style="padding:.35rem .6rem">$\\frac{d}{dx}[cf]=cf'$</td><td style="padding:.35rem .6rem">$\\frac{d}{dx}[3x^4]=12x^3$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">Suma/Diferencia</td><td style="padding:.35rem .6rem">$(f\\pm g)'=f'\\pm g'$</td><td style="padding:.35rem .6rem">$(x^3+x^2)'=3x^2+2x$</td></tr>
</table>

<h4>Derivadas de funciones trigonométricas</h4>
<table style="width:100%;border-collapse:collapse;font-size:.87rem;margin:.6rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.35rem .6rem">Función</th><th style="padding:.35rem .6rem">Derivada</th><th style="padding:.35rem .6rem">Función</th><th style="padding:.35rem .6rem">Derivada</th></tr>
  <tr><td style="padding:.35rem .6rem">$\\sin x$</td><td style="padding:.35rem .6rem">$\\cos x$</td><td style="padding:.35rem .6rem">$\\cos x$</td><td style="padding:.35rem .6rem">$-\\sin x$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">$\\tan x$</td><td style="padding:.35rem .6rem">$\\sec^2 x$</td><td style="padding:.35rem .6rem">$\\cot x$</td><td style="padding:.35rem .6rem">$-\\csc^2 x$</td></tr>
  <tr><td style="padding:.35rem .6rem">$\\sec x$</td><td style="padding:.35rem .6rem">$\\sec x\\tan x$</td><td style="padding:.35rem .6rem">$\\csc x$</td><td style="padding:.35rem .6rem">$-\\csc x\\cot x$</td></tr>
</table>

<h4>Interpretación de la derivada como tasa de cambio</h4>
<p>Si $f(t)$ es la posición de un objeto, entonces:</p>
<ul>
  <li>$f'(t)$ = velocidad instantánea.</li>
  <li>$f''(t)$ = aceleración.</li>
  <li>$f'(t)>0$: el objeto se mueve en dirección positiva.</li>
  <li>$f'(t)<0$: el objeto se mueve en dirección negativa.</li>
</ul>`,
        exercises: [
          { q: "Deriva $f(x)=3x^4-5x^2+7x-2$.", hint: "Aplica regla de potencia a cada término.", answer: "$f'(x)=12x^3-10x+7$" },
          { q: "Deriva $g(x)=4\\sin x - 2\\cos x$.", hint: "Usa las derivadas de seno y coseno.", answer: "$g'(x)=4\\cos x+2\\sin x$" },
          { q: "Encuentra todos los puntos donde la recta tangente a $f(x)=x^3-3x$ es horizontal.", hint: "Una tangente horizontal tiene pendiente 0. Resuelve $f'(x)=0$.", answer: "$f'(x)=3x^2-3=0\\Rightarrow x=\\pm1$. Puntos: $(1,-2)$ y $(-1,2)$." }
        ]
      },
      {
        id: "2_3", num: "2.3", title: "Reglas del producto, cociente y derivadas superiores",
        icon: "✖️",
        summary: `Para derivar productos y cocientes de funciones se usan reglas especiales.`,
        content: `
<h4>Regla del producto</h4>
<p>Si $f$ y $g$ son diferenciables:</p>
<p>$$\\frac{d}{dx}[f\\cdot g] = f'g + fg'$$</p>
<p><strong>Regla mnemónica</strong>: "prima-segunda más primera-prima". No cometas el error $[fg]'=f'g'$.</p>
<p><strong>Ejemplo:</strong> $h(x)=x^2\\sin x$. $h'=2x\\sin x+x^2\\cos x$.</p>

<h4>Regla del cociente</h4>
<p>$$\\frac{d}{dx}\\left[\\frac{f}{g}\\right] = \\frac{f'g - fg'}{g^2}$$</p>
<p><strong>Regla mnemónica</strong>: "prima-baja menos alta-prima, sobre baja al cuadrado".</p>
<p><strong>Error común:</strong> invertir el orden del numerador: recuerda que es $f'g-fg'$, NO $fg'-f'g$.</p>

<h4>Derivadas de orden superior</h4>
<ul>
  <li>$f''(x)=\\frac{d}{dx}[f'(x)]$: segunda derivada.</li>
  <li>$f^{(n)}(x)$: derivada de orden $n$.</li>
  <li>Interpretación física: si $s(t)$ es posición, $s''(t)$ es <strong>aceleración</strong>.</li>
</ul>
<p><strong>Ejemplo:</strong> $f(x)=x^4$. $f'=4x^3$, $f''=12x^2$, $f'''=24x$, $f^{(4)}=24$, $f^{(5)}=0$.</p>

<h4>Simplificación usando $\\tan$, $\\sec$ etc.</h4>
<p>Al derivar funciones trigonométricas, usa identidades para simplificar: $\\sin^2x+\\cos^2x=1$, $1+\\tan^2x=\\sec^2x$, $1+\\cot^2x=\\csc^2x$.</p>`,
        exercises: [
          { q: "Deriva $h(x)=x^2\\sin x$ usando la regla del producto.", hint: "$f=x^2, g=\\sin x$.", answer: "$h'(x)=2x\\sin x + x^2\\cos x$" },
          { q: "Deriva $f(x)=\\frac{x}{\\cos x}$.", hint: "Regla del cociente con $f=x$, $g=\\cos x$.", answer: "$f'(x)=\\frac{\\cos x - x(-\\sin x)}{\\cos^2 x}=\\frac{\\cos x+x\\sin x}{\\cos^2 x}$" },
          { q: "Encuentra $f''(x)$ si $f(x)=x^3\\cos x$.", hint: "Primero aplica regla del producto a $f'$, luego deriva de nuevo.", answer: "$f'=3x^2\\cos x-x^3\\sin x$. $f''=6x\\cos x-3x^2\\sin x-3x^2\\sin x-x^3\\cos x=(6x-x^3)\\cos x-6x^2\\sin x$." }
        ]
      },
      {
        id: "2_4", num: "2.4", title: "La regla de la cadena",
        icon: "⛓️",
        summary: `La regla de la cadena permite derivar funciones compuestas.`,
        content: `
<h4>Regla de la cadena</h4>
<p>Si $y=f(u)$ y $u=g(x)$, entonces $y=f(g(x))$ y:</p>
<p>$$\\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx} = f'(g(x))\\cdot g'(x)$$</p>
<p>En palabras: "deriva la función exterior dejando el interior intacto, luego multiplica por la derivada del interior".</p>

<h4>Proceso paso a paso</h4>
<ol>
  <li>Identifica la función <strong>exterior</strong> y la función <strong>interior</strong> (la composición).</li>
  <li>Deriva la exterior evaluada en el interior.</li>
  <li>Multiplica por la derivada del interior.</li>
</ol>

<h4>Ejemplos</h4>
<ul>
  <li>$\\frac{d}{dx}[\\sin(x^2)]=\\cos(x^2)\\cdot 2x$ &nbsp;(exterior: $\\sin u$, interior: $x^2$)</li>
  <li>$\\frac{d}{dx}[(3x+1)^5]=5(3x+1)^4\\cdot 3=15(3x+1)^4$ &nbsp;(exterior: $u^5$, interior: $3x+1$)</li>
  <li>$\\frac{d}{dx}[e^{x^2}]=e^{x^2}\\cdot 2x$ &nbsp;(exterior: $e^u$, interior: $x^2$)</li>
  <li>$\\frac{d}{dx}[\\ln(\\cos x)]=\\frac{1}{\\cos x}\\cdot(-\\sin x)=-\\tan x$</li>
</ul>

<h4>Cadena con múltiples capas</h4>
<p>Para $y=\\sin^3(x^2)$, hay tres capas: $u^3$, $\\sin v$, $x^2$.</p>
<p>$y'=3\\sin^2(x^2)\\cdot\\cos(x^2)\\cdot 2x = 6x\\sin^2(x^2)\\cos(x^2)$</p>`,
        exercises: [
          { q: "Deriva $y=(x^3+1)^{10}$.", hint: "Regla de la cadena con función exterior $u^{10}$ e interior $u=x^3+1$.", answer: "$y'=10(x^3+1)^9\\cdot 3x^2=30x^2(x^3+1)^9$" },
          { q: "Deriva $f(x)=\\cos(5x^2)$.", hint: "Función exterior: $\\cos(u)$, interior: $5x^2$.", answer: "$f'(x)=-\\sin(5x^2)\\cdot 10x=-10x\\sin(5x^2)$" },
          { q: "Deriva $h(x)=\\sqrt{1+\\tan x}$.", hint: "Escribe $\\sqrt{u}=(u)^{1/2}$ con inner $u=1+\\tan x$.", answer: "$h'=\\frac{1}{2\\sqrt{1+\\tan x}}\\cdot\\sec^2 x=\\frac{\\sec^2 x}{2\\sqrt{1+\\tan x}}$" },
          { q: "Deriva $g(x)=(\\sin(3x^2))^4$.", hint: "Hay tres capas: $u^4$, $\\sin v$, $3x^2$.", answer: "$g'=4\\sin^3(3x^2)\\cdot\\cos(3x^2)\\cdot6x=24x\\sin^3(3x^2)\\cos(3x^2)$" }
        ]
      },
      {
        id: "2_5", num: "2.5", title: "Derivación implícita",
        icon: "🌀",
        summary: `Cuando no se puede despejar y en función de x explícitamente, se usa derivación implícita.`,
        content: `
<h4>¿Cuándo usar derivación implícita?</h4>
<p>Cuando la ecuación $F(x,y)=0$ define $y$ implícitamente (no podemos aislar $y$ fácilmente). Ejemplos: $x^2+y^2=25$, $x^3+y^3=6xy$, $\\sin(xy)=x$.</p>

<h4>Proceso paso a paso</h4>
<ol>
  <li>Deriva ambos lados respecto a $x$.</li>
  <li>Cada vez que derives un término con $y$, aplica la regla de la cadena: $\\frac{d}{dx}[y^n]=ny^{n-1}\\frac{dy}{dx}$.</li>
  <li>Agrupa todos los términos con $\\frac{dy}{dx}$ en un lado.</li>
  <li>Despeja $\\frac{dy}{dx}$.</li>
</ol>

<h4>Ejemplo: $x^2+y^2=25$ (circunferencia)</h4>
<p>$2x+2y\\frac{dy}{dx}=0 \\Rightarrow \\frac{dy}{dx}=-\\frac{x}{y}$</p>
<p>En el punto $(3,4)$: pendiente de la tangente $=-3/4$. Ecuación de la tangente: $y-4=-\\frac{3}{4}(x-3)$.</p>

<h4>Ejemplo: $x^3+y^3=6xy$ (folio de Descartes)</h4>
<p>$3x^2+3y^2\\frac{dy}{dx}=6y+6x\\frac{dy}{dx}$</p>
<p>$(3y^2-6x)\\frac{dy}{dx}=6y-3x^2 \\Rightarrow \\frac{dy}{dx}=\\frac{2y-x^2}{y^2-2x}$</p>

<h4>Diferenciación logarítmica</h4>
<p>Para funciones de la forma $y=[f(x)]^{g(x)}$, conveniente tomar $\\ln$ a ambos lados:</p>
<p>$\\ln y=g(x)\\ln f(x)$, deriva implícitamente: $\\frac{y'}{y}=g'\\ln f+g\\frac{f'}{f}$, despeja $y'=y\\left(g'\\ln f+g\\frac{f'}{f}\\right)$.</p>`,
        exercises: [
          { q: "Halla $\\frac{dy}{dx}$ para $x^3+y^3=6xy$.", hint: "Deriva implícitamente y despeja $dy/dx$.", answer: "$3x^2+3y^2\\frac{dy}{dx}=6y+6x\\frac{dy}{dx}\\Rightarrow\\frac{dy}{dx}=\\frac{2y-x^2}{y^2-2x}$" },
          { q: "Halla la ecuación de la tangente a $x^2+xy+y^2=3$ en $(1,1)$.", hint: "Deriva implícitamente y evalúa en $(1,1)$.", answer: "$2x+y+x\\frac{dy}{dx}+2y\\frac{dy}{dx}=0$. En $(1,1)$: $2+1+(1+2)\\frac{dy}{dx}=0\\Rightarrow\\frac{dy}{dx}=-1$. Tangente: $y-1=-1(x-1)\\Rightarrow y=-x+2$." }
        ]
      },
      {
        id: "2_6", num: "2.6", title: "Razones de cambio relacionadas",
        icon: "🔄",
        summary: `Las razones de cambio relacionadas vinculan tasas de cambio de distintas variables mediante diferenciación implícita respecto al tiempo.`,
        content: `
<h4>Concepto fundamental</h4>
<p>Cuando varias cantidades cambian con el tiempo y están ligadas por una ecuación geométrica o física, sus <strong>tasas de cambio</strong> respecto al tiempo también están relacionadas. Derivamos la ecuación respecto a $t$ (no respecto a $x$).</p>

<h4>Estrategia de 5 pasos</h4>
<ol>
  <li><strong>Diagrama</strong>: dibuja la situación y etiqueta las variables.</li>
  <li><strong>Ecuación</strong>: escribe la relación entre las variables.</li>
  <li><strong>Deriva respecto a $t$</strong>: aplica regla de la cadena a cada variable.</li>
  <li><strong>Sustituye</strong> los valores conocidos en el instante dado.</li>
  <li><strong>Despeja</strong> la razón de cambio desconocida.</li>
</ol>

<h4>Ejemplo: globo esférico</h4>
<p>$V=\\frac{4}{3}\\pi r^3 \\Rightarrow \\frac{dV}{dt}=4\\pi r^2\\frac{dr}{dt}$</p>
<p>Si $\\frac{dV}{dt}=100$ cm³/s y $r=5$ cm: $\\frac{dr}{dt}=\\frac{100}{4\\pi(25)}=\\frac{1}{\\pi}\\approx 0.318$ cm/s.</p>

<h4>Ejemplo: escalera deslizante</h4>
<p>Escalera de longitud $L$ fija contra una pared: $x^2+y^2=L^2$.</p>
<p>$2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=0 \\Rightarrow \\frac{dy}{dt}=-\\frac{x}{y}\\frac{dx}{dt}$</p>
<p>La base se aleja → la cima baja. El signo negativo indica dirección opuesta.</p>`,
        exercises: [
          { q: "Una escalera de 10 m se apoya en una pared. La base se aleja a 1 m/s. ¿Qué tan rápido baja la parte superior cuando la base está a 6 m de la pared?", hint: "$x^2+y^2=100$; deriva respecto a $t$.", answer: "$2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=0$. Con $x=6$, $y=8$: $\\frac{dy}{dt}=-\\frac{6\\cdot1}{8}=-\\frac{3}{4}$ m/s." }
        ]
      }
    ]
  },
  {
    id: "3",
    num: "3",
    title: "Aplicaciones de la derivada",
    color: "#27ae60",
    sections: [
      { id:"3_1", num:"3.1", title:"Extremos en un intervalo", icon:"⛰️",
        summary:"Los valores extremos (máximos y mínimos absolutos) de una función continua en un intervalo cerrado siempre existen.",
        content:`
<h4>Teorema del Valor Extremo</h4>
<p>Si $f$ es <strong>continua</strong> en $[a,b]$, entonces alcanza un máximo absoluto $M$ y un mínimo absoluto $m$ en ese intervalo.</p>

<h4>Definiciones</h4>
<ul>
  <li><strong>Extremo absoluto (global)</strong>: el mayor o menor valor de $f$ en todo el intervalo.</li>
  <li><strong>Extremo relativo (local)</strong>: $f(c)$ es mayor o menor que $f$ en puntos cercanos.</li>
  <li><strong>Número crítico</strong>: $c$ en el dominio donde $f'(c)=0$ o $f'(c)$ no existe.</li>
</ul>

<h4>Método para encontrar extremos absolutos en $[a,b]$</h4>
<ol>
  <li>Verifica que $f$ es continua en $[a,b]$.</li>
  <li>Calcula $f'(x)$ y encuentra los números críticos en $(a,b)$.</li>
  <li>Evalúa $f$ en los críticos y en los extremos $a$ y $b$.</li>
  <li>El mayor valor es el máximo; el menor, el mínimo.</li>
</ol>

<h4>Error común</h4>
<p><strong>No olvides evaluar en los extremos del intervalo</strong>. El máximo absoluto puede estar en $a$ o en $b$, no necesariamente en un número crítico.</p>`,
        exercises:[
          {q:"Halla los extremos absolutos de $f(x)=x^3-3x^2$ en $[-1,3]$.", hint:"Halla críticos, evalúa en ellos y en los extremos.", answer:"$f'(x)=3x^2-6x=3x(x-2)=0\\Rightarrow x=0,2$. $f(-1)=-4, f(0)=0, f(2)=-4, f(3)=0$. Máx: 0 (en $x=0$ y $x=3$); Mín: −4 (en $x=-1$ y $x=2$)."},
          {q:"Encuentra los extremos absolutos de $f(x)=x^2-4x+1$ en $[0,5]$.", hint:"Vértice de la parábola + extremos del intervalo.", answer:"$f'=2x-4=0\\Rightarrow x=2$. $f(0)=1, f(2)=-3, f(5)=6$. Mín absoluto: $-3$ en $x=2$; Máx absoluto: $6$ en $x=5$."}
        ]
      },
      { id:"3_2", num:"3.2", title:"Teorema de Rolle y del valor medio", icon:"🎯",
        summary:"Estos teoremas garantizan la existencia de puntos con propiedades especiales dentro de un intervalo.",
        content:`
<h4>Teorema de Rolle</h4>
<p>Si $f$ es continua en $[a,b]$, diferenciable en $(a,b)$ y $f(a)=f(b)$, entonces <strong>existe al menos un $c\\in(a,b)$</strong> tal que $f'(c)=0$.</p>
<p>Interpretación: si la función empieza y termina al mismo nivel, en algún punto intermedio tiene una tangente horizontal.</p>

<h4>Teorema del Valor Medio (TVM)</h4>
<p>Si $f$ es continua en $[a,b]$ y diferenciable en $(a,b)$, entonces existe $c\\in(a,b)$ tal que:</p>
<p>$$f'(c)=\\frac{f(b)-f(a)}{b-a}$$</p>
<p>Interpretación: la pendiente instantánea en $c$ es igual a la pendiente promedio en $[a,b]$. En física: hay un instante en que la velocidad instantánea iguala la velocidad media.</p>

<h4>Consecuencias del TVM</h4>
<ul>
  <li>Si $f'(x)=0$ para todo $x$, entonces $f$ es constante.</li>
  <li>Si $f'(x)>0$ para todo $x\\in(a,b)$, entonces $f$ es creciente en $[a,b]$.</li>
  <li>Si $f'(x)=g'(x)$ para todo $x$, entonces $f(x)=g(x)+C$ para alguna constante.</li>
</ul>`,
        exercises:[
          {q:"Verifica el TVM para $f(x)=x^2$ en $[0,2]$.", hint:"Calcula $\\frac{f(2)-f(0)}{2-0}$ y luego resuelve $f'(c)=$ ese valor.", answer:"$\\frac{4-0}{2}=2=f'(c)=2c\\Rightarrow c=1\\in(0,2)$. ✓"},
          {q:"Aplica el Teorema de Rolle a $f(x)=x^3-4x$ en $[-2,2]$.", hint:"Verifica condiciones y encuentra $c$.", answer:"$f(-2)=-8+8=0=f(2)=8-8$. Condiciones OK. $f'(x)=3x^2-4=0\\Rightarrow x=\\pm\\frac{2}{\\sqrt{3}}\\approx\\pm1.15$. Ambos en $(-2,2)$."}
        ]
      },
      { id:"3_3", num:"3.3", title:"Funciones crecientes/decrecientes (1ª derivada)", icon:"📈",
        summary:"El signo de f'(x) determina si la función crece o decrece, y el cambio de signo localiza extremos relativos.",
        content:`
<h4>Criterio de la primera derivada para monotonía</h4>
<ul>
  <li>$f'(x)>0$ en $(a,b)\\Rightarrow f$ es <strong>estrictamente creciente</strong> en $(a,b)$.</li>
  <li>$f'(x)<0$ en $(a,b)\\Rightarrow f$ es <strong>estrictamente decreciente</strong> en $(a,b)$.</li>
  <li>$f'(x)=0$ en todo $(a,b) \\Rightarrow f$ es <strong>constante</strong> en $(a,b)$.</li>
</ul>

<h4>Criterio de la primera derivada para extremos relativos</h4>
<p>En un número crítico $c$:</p>
<table style="width:100%;border-collapse:collapse;font-size:.87rem;margin:.6rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.35rem .6rem">Cambio de signo de $f'$</th><th style="padding:.35rem .6rem">Tipo de extremo en $c$</th></tr>
  <tr><td style="padding:.35rem .6rem">$+$ a $-$ (izq. a der.)</td><td style="padding:.35rem .6rem"><strong>Máximo relativo</strong></td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">$-$ a $+$ (izq. a der.)</td><td style="padding:.35rem .6rem"><strong>Mínimo relativo</strong></td></tr>
  <tr><td style="padding:.35rem .6rem">No hay cambio de signo</td><td style="padding:.35rem .6rem">No es extremo (es un punto de inflexión plano)</td></tr>
</table>

<h4>Procedimiento</h4>
<ol>
  <li>Calcula $f'(x)$.</li>
  <li>Encuentra los números críticos y los puntos donde $f'$ no existe.</li>
  <li>Construye una <strong>tabla de signos</strong> de $f'$ dividiendo la recta real por esos puntos.</li>
  <li>Determina crecimiento/decrecimiento en cada subintervalo.</li>
</ol>`,
        exercises:[
          {q:"Halla los intervalos donde $f(x)=x^3-6x^2+9x$ es creciente o decreciente.", hint:"Resuelve $f'(x)=0$ y analiza el signo.", answer:"$f'=3x^2-12x+9=3(x-1)(x-3)$. Creciente: $(-\\infty,1)\\cup(3,\\infty)$; Decreciente: $(1,3)$."},
          {q:"Usa el criterio de la 1ª derivada para clasificar los extremos de $f(x)=x^3-6x^2+9x$.", hint:"Ya conoces los números críticos $x=1$ y $x=3$.", answer:"En $x=1$: $f'$ pasa de + a −, máximo relativo $f(1)=4$. En $x=3$: $f'$ pasa de − a +, mínimo relativo $f(3)=0$."}
        ]
      },
      { id:"3_4", num:"3.4", title:"Concavidad y 2ª derivada", icon:"〽️",
        summary:"La segunda derivada indica la concavidad de la curva y la existencia de puntos de inflexión.",
        content:`
<h4>Concavidad</h4>
<ul>
  <li>$f''(x)>0$ en $(a,b)$: $f$ es <strong>cóncava hacia arriba</strong> (forma de taza $\\cup$). La curva está por encima de sus tangentes.</li>
  <li>$f''(x)<0$ en $(a,b)$: $f$ es <strong>cóncava hacia abajo</strong> (forma de cúpula $\\cap$). La curva está por debajo de sus tangentes.</li>
</ul>

<h4>Puntos de inflexión</h4>
<p>Un <strong>punto de inflexión</strong> es un punto donde la concavidad cambia de sentido. Puede ocurrir si $f''(c)=0$ o $f''(c)$ no existe, <em>pero solo si la concavidad realmente cambia</em> a ambos lados de $c$.</p>
<p><strong>Error común</strong>: no todo punto donde $f''=0$ es un punto de inflexión. Ejemplo: $f(x)=x^4$, $f''(0)=0$ pero $f''$ no cambia de signo → no es inflexión.</p>

<h4>Criterio de la segunda derivada para extremos relativos</h4>
<table style="width:100%;border-collapse:collapse;font-size:.87rem;margin:.6rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.35rem .6rem">Condiciones</th><th style="padding:.35rem .6rem">Conclusión</th></tr>
  <tr><td style="padding:.35rem .6rem">$f'(c)=0$ y $f''(c)>0$</td><td style="padding:.35rem .6rem"><strong>Mínimo relativo</strong> en $c$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">$f'(c)=0$ y $f''(c)<0$</td><td style="padding:.35rem .6rem"><strong>Máximo relativo</strong> en $c$</td></tr>
  <tr><td style="padding:.35rem .6rem">$f'(c)=0$ y $f''(c)=0$</td><td style="padding:.35rem .6rem">El criterio <strong>falla</strong> — usa el de la 1ª derivada</td></tr>
</table>`,
        exercises:[
          {q:"Determina los puntos de inflexión de $f(x)=x^4-4x^3$.", hint:"Halla $f''$ y resuélve $f''(x)=0$, luego verifica cambio de concavidad.", answer:"$f'=4x^3-12x^2$, $f''=12x^2-24x=12x(x-2)=0\\Rightarrow x=0,2$. Comprueba: $f''$ cambia signo en ambos. PI en $(0,0)$ y $(2,-16)$."},
          {q:"Clasifica el extremo en $x=1$ de $f(x)=2x^3-3x^2$ usando la 2ª derivada.", hint:"Calcula $f'(1)$ y $f''(1)$.", answer:"$f'=6x^2-6x$, $f'(1)=0$. $f''=12x-6$, $f''(1)=6>0$. Mínimo relativo en $x=1$."}
        ]
      },
      { id:"3_5", num:"3.5", title:"Límites al infinito", icon:"➡️∞",
        summary:"Describen el comportamiento de la función cuando x crece o decrece sin límite; determinan asíntotas horizontales.",
        content:`
<h4>Definición</h4>
<p>$\\lim_{x\\to+\\infty}f(x)=L$ significa que $f(x)$ se acerca a $L$ cuando $x$ crece sin límite. La recta $y=L$ es una <strong>asíntota horizontal</strong>.</p>

<h4>Límites de funciones racionales al infinito</h4>
<p>Para $\\frac{p(x)}{q(x)}$ donde $n=\\deg(p)$ y $m=\\deg(q)$:</p>
<ul>
  <li>$n < m$: el límite es $\\mathbf{0}$ (denominador domina).</li>
  <li>$n = m$: el límite es el <strong>cociente de los coeficientes líderes</strong>.</li>
  <li>$n > m$: el límite es $\\pm\\infty$ (asíntota oblicua, no horizontal).</li>
</ul>
<p><strong>Técnica</strong>: divide numerador y denominador por la potencia más alta de $x$.</p>

<h4>Límites al infinito con raíces</h4>
<p>Para $\\lim_{x\\to+\\infty}\\frac{\\sqrt{x^2+1}}{x}$: divide por $x=\\sqrt{x^2}$ (para $x>0$):</p>
<p>$\\frac{\\sqrt{x^2+1}}{x}=\\sqrt{\\frac{x^2+1}{x^2}}=\\sqrt{1+\\frac{1}{x^2}}\\to 1$</p>

<h4>Límites importantes al infinito</h4>
<ul>
  <li>$\\lim_{x\\to\\infty}\\frac{\\ln x}{x}=0$ ($x$ domina a $\\ln x$)</li>
  <li>$\\lim_{x\\to\\infty}\\frac{x^n}{e^x}=0$ para cualquier $n$ ($e^x$ domina todo polinomio)</li>
  <li>$\\lim_{x\\to\\infty}x^{1/x}=1$</li>
</ul>`,
        exercises:[
          {q:"Calcula $\\lim_{x\\to\\infty}\\frac{3x^2-2x+1}{5x^2+4}$.", hint:"Divide numerador y denominador por $x^2$.", answer:"$\\lim_{x\\to\\infty}\\frac{3-2/x+1/x^2}{5+4/x^2}=\\frac{3-0+0}{5+0}=\\frac{3}{5}$"},
          {q:"Calcula $\\lim_{x\\to\\infty}\\frac{4x^3-1}{2x^2+x}$.", hint:"Grado numerador (3) > grado denominador (2).", answer:"El límite es $+\\infty$ (divide por $x^2$: obtienes $\\frac{4x-1/x^2}{2+1/x}\\to\\infty$)."}
        ]
      },
      { id:"3_6", num:"3.6", title:"Resumen del trazado de curvas", icon:"✏️",
        summary:"Combina toda la información de la función y sus derivadas para producir una gráfica precisa y completa.",
        content:`
<h4>Guía completa de análisis de funciones</h4>
<ol>
  <li><strong>Dominio</strong>: dónde está definida $f$.</li>
  <li><strong>Interceptos</strong>: con eje $x$ (raíces de $f$) y con eje $y$ ($f(0)$).</li>
  <li><strong>Simetría</strong>: ¿es par, impar? ¿Es periódica?</li>
  <li><strong>Asíntotas</strong>: verticales (denominador = 0), horizontales (límites al infinito), oblicuas (cuando el grado del numerador supera al denominador en 1).</li>
  <li><strong>Monotonía</strong>: intervalos donde $f'>0$ (crece) o $f'<0$ (decrece) usando tabla de signos de $f'$.</li>
  <li><strong>Extremos relativos</strong>: en los números críticos, usando el criterio de la 1ª o 2ª derivada.</li>
  <li><strong>Concavidad</strong>: intervalos donde $f''>0$ ($\\cup$) o $f''<0$ ($\\cap$) usando tabla de signos de $f''$.</li>
  <li><strong>Puntos de inflexión</strong>: donde la concavidad cambia.</li>
  <li><strong>Dibuja</strong>: usa toda la información anterior.</li>
</ol>

<h4>Asíntota oblicua</h4>
<p>Si $\\deg(p)=\\deg(q)+1$, hay asíntota oblicua $y=mx+b$. Se obtiene dividiendo $p(x)\\div q(x)$: el cociente da la recta y el residuo desaparece al infinito.</p>
<p>Ejemplo: $\\frac{x^3+1}{x^2}=x+\\frac{1}{x^2}\\to x$. Asíntota oblicua: $y=x$.</p>`,
        exercises:[]
      },
      { id:"3_7", num:"3.7", title:"Problemas de optimización", icon:"🎯",
        summary:"Encontrar el máximo o mínimo de una cantidad real usando derivadas y restricciones del problema.",
        content:`
<h4>Procedimiento de optimización</h4>
<ol>
  <li><strong>Define variables</strong>: identifica qué se quiere maximizar/minimizar.</li>
  <li><strong>Función objetivo</strong>: exprésala en una sola variable usando restricciones.</li>
  <li><strong>Dominio</strong>: determina los valores válidos (intervalo cerrado si es posible).</li>
  <li><strong>Deriva e iguala a cero</strong>: encuentra números críticos.</li>
  <li><strong>Clasifica</strong>: usando la segunda derivada o evaluando en los extremos.</li>
  <li><strong>Responde</strong>: da el valor de la variable y el valor óptimo de la función.</li>
</ol>

<h4>Problemas típicos</h4>
<table style="width:100%;border-collapse:collapse;font-size:.86rem;margin:.6rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.35rem .6rem;text-align:left">Tipo</th><th style="padding:.35rem .6rem;text-align:left">Clave</th></tr>
  <tr><td style="padding:.35rem .6rem">Área máxima con perímetro fijo</td><td style="padding:.35rem .6rem">Cuadrado o círculo maximizan área</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">Costo mínimo de caja/recipiente</td><td style="padding:.35rem .6rem">Relaciona dimensiones con volumen</td></tr>
  <tr><td style="padding:.35rem .6rem">Punto de distancia mínima a una curva</td><td style="padding:.35rem .6rem">Minimiza $d^2$ en lugar de $d$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">Ángulo óptimo/posición óptima</td><td style="padding:.35rem .6rem">Usa trig y deriva</td></tr>
</table>`,
        exercises:[
          {q:"De todos los rectángulos con perímetro 120 m, ¿cuál tiene el área máxima?", hint:"Área $A=xy$, restricción $2x+2y=120\\Rightarrow y=60-x$.", answer:"$A=x(60-x)=60x-x^2$. $A'=60-2x=0\\Rightarrow x=30$. Cuadrado de lado 30 m; área máxima = 900 m²."},
          {q:"Un fabricante quiere construir una caja abierta (sin tapa) de base cuadrada con volumen 32 m³. Minimiza el costo total del material.", hint:"$V=x^2h=32\\Rightarrow h=32/x^2$. Costo = base + 4 paredes laterales.", answer:"$C=x^2+4\\cdot x\\cdot h=x^2+4x\\cdot\\frac{32}{x^2}=x^2+\\frac{128}{x}$. $C'=2x-\\frac{128}{x^2}=0\\Rightarrow x^3=64\\Rightarrow x=4$. Dimensiones: 4×4×2 m."}
        ]
      },
      { id:"3_8", num:"3.8", title:"Método de Newton", icon:"🔁",
        summary:"Algoritmo iterativo para encontrar raíces de ecuaciones mediante aproximaciones sucesivas con la recta tangente.",
        content:`
<h4>Idea geométrica</h4>
<p>Partimos de una aproximación inicial $x_0$. La recta tangente en $(x_0, f(x_0))$ cruza el eje $x$ en $x_1$, que suele estar más cerca de la raíz. Repetimos el proceso.</p>

<h4>Fórmula de Newton-Raphson</h4>
<p>$$x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}$$</p>
<p>El método converge cuadráticamente (el número de decimales correctos se duplica en cada iteración) cuando $x_0$ es una buena aproximación inicial.</p>

<h4>¿Cuándo puede fallar?</h4>
<ul>
  <li>Si $f'(x_n)=0$ en alguna iteración (división por cero).</li>
  <li>Si $x_0$ está lejos de la raíz, puede diverger o converger a otra raíz.</li>
  <li>Funciones con comportamiento oscilatorio pueden crear ciclos.</li>
</ul>

<h4>Ejemplo</h4>
<p>Calcular $\\sqrt[3]{2}$: equivale a resolver $f(x)=x^3-2=0$. Con $x_0=1$:</p>
<p>$x_1=1-\\frac{-1}{3}=\\frac{4}{3}\\approx1.333$</p>
<p>$x_2=\\frac{4}{3}-\\frac{(4/3)^3-2}{3(4/3)^2}\\approx1.264$. (La raíz exacta es $\\approx1.2599$.)</p>`,
        exercises:[
          {q:"Use el método de Newton con $x_0=1$ para aproximar la raíz de $f(x)=x^3-2$.", hint:"$f'(x)=3x^2$. Aplica una iteración.", answer:"$x_1=1-\\frac{1-2}{3}=1+\\frac{1}{3}\\approx 1.333$. (La raíz exacta es $\\sqrt[3]{2}\\approx 1.2599$.)"},
          {q:"Aplica dos iteraciones del método de Newton a $f(x)=x^2-5$ con $x_0=2$ para aproximar $\\sqrt{5}$.", hint:"$f'(x)=2x$.", answer:"$x_1=2-\\frac{4-5}{4}=2+0.25=2.25$; $x_2=2.25-\\frac{2.25^2-5}{2(2.25)}=2.25-\\frac{0.0625}{4.5}\\approx2.2361$. (Exacto: $\\sqrt{5}\\approx2.2361$.)"}
        ]
      },
      { id:"3_9", num:"3.9", title:"Diferenciales", icon:"∂",
        summary:"Los diferenciales linealizan localmente una función para aproximar cambios pequeños de manera simple.",
        content:`
<h4>Definiciones</h4>
<ul>
  <li>$dx = \\Delta x$: el incremento en $x$ (exacto).</li>
  <li>$dy = f'(x)\\,dx$: el <strong>diferencial de $y$</strong> (aproximación lineal al cambio).</li>
  <li>$\\Delta y = f(x+dx)-f(x)$: el cambio real en $y$.</li>
</ul>
<p>Para $dx$ pequeño: $\\Delta y \\approx dy$.</p>

<h4>Interpretación geométrica</h4>
<p>$dy$ es el cambio vertical en la recta tangente cuando $x$ cambia en $dx$. La diferencia $\\Delta y - dy$ es el error de la aproximación (de orden $dx^2$).</p>

<h4>Aplicaciones</h4>
<ul>
  <li><strong>Aproximación numérica</strong>: calcular $f(x+\\Delta x)\\approx f(x)+f'(x)\\Delta x$ sin calculadora.</li>
  <li><strong>Propagación de errores</strong>: si una medición $x$ tiene error $dx$, el error en $f(x)$ es $\\approx|f'(x)||dx|$.</li>
  <li><strong>Error relativo</strong>: $\\frac{dy}{y}=\\frac{f'(x)}{f(x)}dx$.</li>
</ul>

<h4>Ejemplo: propagación de errores</h4>
<p>Si el radio de una esfera se mide como $r=5$ cm con error $dr=0.02$ cm:</p>
<p>$V=\\frac{4}{3}\\pi r^3 \\Rightarrow dV=4\\pi r^2 dr=4\\pi(25)(0.02)=2\\pi\\approx6.28$ cm³.</p>`,
        exercises:[
          {q:"Usa diferenciales para aproximar $\\sqrt{4.02}$.", hint:"$f(x)=\\sqrt{x}$, $f'(x)=\\frac{1}{2\\sqrt{x}}$, $x=4$, $dx=0.02$.", answer:"$dy=\\frac{1}{2\\sqrt{4}}(0.02)=\\frac{0.02}{4}=0.005$. Entonces $\\sqrt{4.02}\\approx 2+0.005=2.005$."},
          {q:"Usa diferenciales para aproximar $\\cos(61°)=(\\cos 60°+1°\\cdot(\\text{rad}))$.", hint:"$f(x)=\\cos x$, $x=\\pi/3$, $dx=\\pi/180$.", answer:"$dy=-\\sin(\\pi/3)\\cdot(\\pi/180)=-\\frac{\\sqrt{3}}{2}\\cdot0.01745\\approx-0.0151$. $\\cos61°\\approx0.5-0.0151=0.4849$."}
        ]
      }
    ]
  },
  {
    id: "4",
    num: "4",
    title: "Integración",
    color: "#f39c12",
    sections: [
      { id:"4_1", num:"4.1", title:"Antiderivadas e integración indefinida", icon:"∫",
        summary:"La antiderivada es la operación inversa de la derivada. La integral indefinida representa toda la familia de antiderivadas.",
        content:`
<h4>Concepto de antiderivada</h4>
<p>$F$ es una <strong>antiderivada</strong> de $f$ si $F'(x)=f(x)$. Como $(F+C)'=f$ para cualquier constante $C$, la familia completa es $F(x)+C$.</p>

<h4>Notación</h4>
<p>$$\\int f(x)\\,dx = F(x)+C$$</p>
<p>Se lee "integral indefinida de $f(x)$ respecto a $x$". El símbolo $dx$ indica la variable de integración.</p>

<h4>Tabla de integrales básicas</h4>
<table style="width:100%;border-collapse:collapse;font-size:.86rem;margin:.6rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.35rem .6rem">Integral</th><th style="padding:.35rem .6rem">Resultado</th></tr>
  <tr><td style="padding:.35rem .6rem">$\\int x^n\\,dx$ ($n\\neq-1$)</td><td style="padding:.35rem .6rem">$\\frac{x^{n+1}}{n+1}+C$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">$\\int \\frac{1}{x}\\,dx$</td><td style="padding:.35rem .6rem">$\\ln|x|+C$</td></tr>
  <tr><td style="padding:.35rem .6rem">$\\int e^x\\,dx$</td><td style="padding:.35rem .6rem">$e^x+C$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">$\\int \\sin x\\,dx$</td><td style="padding:.35rem .6rem">$-\\cos x+C$</td></tr>
  <tr><td style="padding:.35rem .6rem">$\\int \\cos x\\,dx$</td><td style="padding:.35rem .6rem">$\\sin x+C$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">$\\int \\sec^2 x\\,dx$</td><td style="padding:.35rem .6rem">$\\tan x+C$</td></tr>
  <tr><td style="padding:.35rem .6rem">$\\int \\frac{1}{\\sqrt{1-x^2}}\\,dx$</td><td style="padding:.35rem .6rem">$\\arcsin x+C$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">$\\int \\frac{1}{1+x^2}\\,dx$</td><td style="padding:.35rem .6rem">$\\arctan x+C$</td></tr>
</table>

<h4>Propiedades</h4>
<ul>
  <li>$\\int[f\\pm g]\\,dx=\\int f\\,dx\\pm\\int g\\,dx$</li>
  <li>$\\int cf\\,dx=c\\int f\\,dx$</li>
</ul>`,
        exercises:[
          {q:"Calcula $\\int(3x^2-4x+5)\\,dx$.", hint:"Aplica la regla de potencias a cada término.", answer:"$x^3-2x^2+5x+C$"},
          {q:"Calcula $\\int\\sec^2 x\\,dx$.", hint:"¿Qué función tiene $\\sec^2 x$ como derivada?", answer:"$\\tan x+C$"},
          {q:"Calcula $\\int\\frac{1}{\\sqrt{x}}\\,dx$.", hint:"Escribe como $x^{-1/2}$ y aplica la regla de potencias.", answer:"$\\int x^{-1/2}\\,dx=\\frac{x^{1/2}}{1/2}+C=2\\sqrt{x}+C$"}
        ]
      },
      { id:"4_2", num:"4.2", title:"Área", icon:"🟦",
        summary:"El área bajo una curva se obtiene como límite de sumas de rectángulos (sumas de Riemann) cuando la partición se hace infinitamente fina.",
        content:`
<h4>Problema del área</h4>
<p>¿Cuánto mide el área bajo $y=f(x)\geq0$ en el intervalo $[a,b]$? La idea: dividir el intervalo en $n$ subintervalos de ancho $\\Delta x=\\frac{b-a}{n}$ y aproximar con rectángulos.</p>

<h4>Suma de Riemann</h4>
<p>$$S_n=\\sum_{i=1}^n f(x_i^*)\\Delta x$$</p>
<p>donde $x_i^*$ es un punto en el $i$-ésimo subintervalo. Las variantes más comunes:</p>
<ul>
  <li><strong>Suma izquierda</strong>: $x_i^*=x_{i-1}=a+(i-1)\\Delta x$.</li>
  <li><strong>Suma derecha</strong>: $x_i^*=x_i=a+i\\Delta x$.</li>
  <li><strong>Suma media</strong>: $x_i^*=$ punto medio de cada subintervalo.</li>
</ul>

<h4>Área exacta como límite</h4>
<p>$$A=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i)\\Delta x = \\int_a^b f(x)\\,dx$$</p>
<p>El Teorema Fundamental proporciona el método eficiente para evaluar esta integral.</p>

<h4>Fórmulas de suma útiles</h4>
<p>$\\sum_{i=1}^n i=\\frac{n(n+1)}{2}$, $\\sum_{i=1}^n i^2=\\frac{n(n+1)(2n+1)}{6}$, $\\sum_{i=1}^n i^3=\\left[\\frac{n(n+1)}{2}\\right]^2$</p>`,
        exercises:[
          {q:"Usa sumas con $n=4$ rectángulos derechos para aproximar $\\int_0^2 x^2\\,dx$.", hint:"$\\Delta x=0.5$, $x_i=0.5, 1, 1.5, 2$.", answer:"$S=0.5(0.25+1+2.25+4)=0.5\\cdot7.5=3.75$. (El valor exacto es $8/3\\approx2.667$.)"},
          {q:"¿Por qué la suma derecha sobreestima el área si $f$ es creciente?", hint:"Compara el valor de $f$ en el extremo derecho con la función en el subintervalo.", answer:"Si $f$ es creciente, el valor máximo en cada subintervalo está en el extremo derecho. El rectángulo tiene más área que la región bajo la curva."}
        ]
      },
      { id:"4_3", num:"4.3", title:"Sumas de Riemann e integrales definidas", icon:"Σ",
        summary:"La integral definida es el límite preciso de las sumas de Riemann. Tiene interpretación como área neta.",
        content:`
<h4>Definición formal</h4>
<p>Dado $f$ acotada en $[a,b]$, para cada partición $\\{a=x_0<x_1<\\ldots<x_n=b\\}$:</p>
<p>$$\\int_a^b f(x)\\,dx = \\lim_{\\|\\Delta\\|\\to 0}\\sum_{i=1}^n f(x_i^*)\\Delta x_i$$</p>
<p>donde $\\|\\Delta\\|$ es la longitud del subintervalo más largo.</p>

<h4>Interpretación geométrica</h4>
<ul>
  <li>Si $f(x)\\geq 0$: la integral es el área entre la curva y el eje $x$.</li>
  <li>Si $f(x)\\leq 0$: la integral es el negativo del área (debajo del eje).</li>
  <li>En general: <strong>área neta</strong> (área sobre el eje menos área bajo el eje).</li>
</ul>

<h4>Propiedades de la integral definida</h4>
<ul>
  <li>$\\int_a^a f\\,dx = 0$</li>
  <li>$\\int_a^b f\\,dx = -\\int_b^a f\\,dx$</li>
  <li>$\\int_a^b[f\\pm g]\\,dx = \\int_a^b f\\,dx\\pm\\int_a^b g\\,dx$</li>
  <li>$\\int_a^b cf\\,dx = c\\int_a^b f\\,dx$</li>
  <li>$\\int_a^b f\\,dx = \\int_a^c f\\,dx+\\int_c^b f\\,dx$ (aditividad en $c\\in[a,b]$)</li>
  <li>Si $f(x)\\geq g(x)$ en $[a,b]$: $\\int_a^b f\\,dx\\geq\\int_a^b g\\,dx$</li>
</ul>`,
        exercises:[]
      },
      { id:"4_4", num:"4.4", title:"Teorema fundamental del cálculo", icon:"🏛️",
        summary:"El Teorema Fundamental une la diferenciación y la integración: son operaciones inversas. Convierte integrales definidas en antiderivadas.",
        content:`
<h4>TFC — Parte 1 (Función integral)</h4>
<p>Si $f$ es continua en $[a,b]$ y $F(x)=\\int_a^x f(t)\\,dt$, entonces:</p>
<p>$$F'(x)=f(x)$$</p>
<p>Significado: la función integral acumula área, y su tasa de cambio es la función original.</p>
<p><strong>Ejemplo con regla de la cadena</strong>: $\\frac{d}{dx}\\int_1^{x^2}\\sin t\\,dt=\\sin(x^2)\\cdot 2x$.</p>

<h4>TFC — Parte 2 (Cálculo eficiente)</h4>
<p>Si $f$ es continua en $[a,b]$ y $F$ es cualquier antiderivada de $f$:</p>
<p>$$\\int_a^b f(x)\\,dx = F(b)-F(a) = \\bigl[F(x)\\bigr]_a^b$$</p>
<p>Este resultado elimina la necesidad de calcular el límite de sumas de Riemann.</p>

<h4>Importancia histórica</h4>
<p>Inventado independientemente por <strong>Newton</strong> y <strong>Leibniz</strong> en el siglo XVII. Une los problemas de la tangente (derivada) y del área (integral) que parecían no relacionados.</p>

<h4>Integrales impropias (anticipo)</h4>
<p>Si el intervalo es infinito o $f$ tiene discontinuidades, se reemplaza el extremo por un límite: $\\int_a^\\infty f\\,dx=\\lim_{b\\to\\infty}\\int_a^b f\\,dx$.</p>`,
        exercises:[
          {q:"Evalúa $\\int_1^3 (2x+1)\\,dx$.", hint:"Halla la antiderivada, evalúa y calcula $F(3)-F(1)$.", answer:"$F(x)=x^2+x$. $F(3)-F(1)=(9+3)-(1+1)=12-2=10$."},
          {q:"Calcula $\\frac{d}{dx}\\int_0^x \\sqrt{t^3+1}\\,dt$.", hint:"TFC Parte 1: la derivada de la función integral es el integrando evaluado en el límite variable.", answer:"$\\sqrt{x^3+1}$"},
          {q:"Evalúa $\\int_0^{\\pi/2}\\cos x\\,dx$.", hint:"Antiderivada de $\\cos x$ es $\\sin x$.", answer:"$[\\sin x]_0^{\\pi/2}=\\sin(\\pi/2)-\\sin(0)=1-0=1$."}
        ]
      },
      { id:"4_5", num:"4.5", title:"Integración por sustitución", icon:"🔀",
        summary:"La sustitución invierte la regla de la cadena: simplifica integrales reconociendo un patrón f(g(x))g'(x).",
        content:`
<h4>Idea</h4>
<p>Si en el integrando aparece $f(g(x))\\cdot g'(x)$, se puede sustituir $u=g(x)$, $du=g'(x)\\,dx$:</p>
<p>$$\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du$$</p>

<h4>Procedimiento</h4>
<ol>
  <li>Identifica una función interna $u=g(x)$ cuya derivada $g'(x)$ aparece (tal vez multiplicada por una constante).</li>
  <li>Calcula $du=g'(x)\\,dx$ y despeja $dx$.</li>
  <li>Reescribe todo el integrando en términos de $u$.</li>
  <li>Integra respecto a $u$.</li>
  <li>Regresa a la variable original.</li>
</ol>

<h4>Para integrales definidas</h4>
<p>Cambia también los límites: si $u=g(x)$, cuando $x=a$, $u=g(a)$; cuando $x=b$, $u=g(b)$:</p>
<p>$$\\int_a^b f(g(x))g'(x)\\,dx=\\int_{g(a)}^{g(b)}f(u)\\,du$$</p>

<h4>Reconocimiento de patrones comunes</h4>
<table style="width:100%;border-collapse:collapse;font-size:.86rem;margin:.6rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.35rem .6rem">Patrón</th><th style="padding:.35rem .6rem">Sustitución</th></tr>
  <tr><td style="padding:.35rem .6rem">$\\int (ax+b)^n\\,dx$</td><td style="padding:.35rem .6rem">$u=ax+b$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">$\\int x^k f(x^{k+1})\\,dx$</td><td style="padding:.35rem .6rem">$u=x^{k+1}$</td></tr>
  <tr><td style="padding:.35rem .6rem">$\\int\\frac{f'(x)}{f(x)}\\,dx$</td><td style="padding:.35rem .6rem">$u=f(x)\\Rightarrow\\ln|u|+C$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">$\\int e^{g(x)}g'(x)\\,dx$</td><td style="padding:.35rem .6rem">$u=g(x)\\Rightarrow e^u+C$</td></tr>
</table>`,
        exercises:[
          {q:"Calcula $\\int 2x(x^2+1)^5\\,dx$.", hint:"Sustituye $u=x^2+1$, $du=2x\\,dx$.", answer:"$\\int u^5\\,du=\\frac{u^6}{6}+C=\\frac{(x^2+1)^6}{6}+C$"},
          {q:"Calcula $\\int \\cos(3x)\\,dx$.", hint:"$u=3x$, $du=3\\,dx$.", answer:"$\\frac{1}{3}\\sin(3x)+C$"},
          {q:"Calcula $\\int_0^1 4x(1+2x^2)^3\\,dx$.", hint:"$u=1+2x^2$, cambia límites: $u(0)=1$, $u(1)=3$.", answer:"$\\int_1^3 u^3\\,du=[u^4/4]_1^3=(81-1)/4=20$."}
        ]
      }
    ]
  },
  {
    id: "5",
    num: "5",
    title: "Logaritmos, exponenciales y funciones trascendentes",
    color: "#8e44ad",
    sections: [
      { id:"5_1", num:"5.1", title:"Logaritmo natural: derivación", icon:"ln",
        summary:"El logaritmo natural ln(x) se define como integral y tiene propiedades de derivación elegantes.",
        content:`
<h4>Definición integral del logaritmo</h4>
<p>$$\\ln x = \\int_1^x \\frac{1}{t}\\,dt, \\quad x>0$$</p>
<p>Esta definición establece que $\\ln 1=0$ y que $\\frac{d}{dx}[\\ln x]=\\frac{1}{x}$ directamente por el TFC.</p>

<h4>Propiedades del logaritmo natural</h4>
<ul>
  <li>$\\ln(ab)=\\ln a+\\ln b$</li>
  <li>$\\ln(a/b)=\\ln a-\\ln b$</li>
  <li>$\\ln(a^r)=r\\ln a$</li>
  <li>$\\ln 1=0$, $\\ln e=1$</li>
  <li>$e\\approx 2.71828...$</li>
</ul>

<h4>Derivadas con logaritmos</h4>
<table style="width:100%;border-collapse:collapse;font-size:.86rem;margin:.6rem 0">
  <tr style="background:var(--bg3)"><th style="padding:.35rem .6rem">Función</th><th style="padding:.35rem .6rem">Derivada</th></tr>
  <tr><td style="padding:.35rem .6rem">$\\ln x$</td><td style="padding:.35rem .6rem">$\\frac{1}{x}$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:.35rem .6rem">$\\ln|u|$</td><td style="padding:.35rem .6rem">$\\frac{u'}{u}$</td></tr>
  <tr><td style="padding:.35rem .6rem">$\\ln_a x=\\frac{\\ln x}{\\ln a}$</td><td style="padding:.35rem .6rem">$\\frac{1}{x\\ln a}$</td></tr>
</table>

<h4>Diferenciación logarítmica</h4>
<p>Útil para funciones con productos, cocientes y potencias. Toma $\\ln$ de ambos lados antes de derivar:</p>
<p>$y=\\frac{x^2\\sqrt{x+1}}{(3x-1)^4}\\Rightarrow \\ln y=2\\ln x+\\frac{1}{2}\\ln(x+1)-4\\ln(3x-1)$</p>
<p>Luego: $\\frac{y'}{y}=\\frac{2}{x}+\\frac{1}{2(x+1)}-\\frac{12}{3x-1}$, despeja $y'=y\\cdot(\ldots)$.</p>`,
        exercises:[
          {q:"Deriva $f(x)=\\ln(x^2+1)$.", hint:"Regla de la cadena.", answer:"$f'(x)=\\frac{2x}{x^2+1}$"},
          {q:"Deriva $y=\\ln(\\cos x)$.", hint:"$u=\\cos x$, $u'=-\\sin x$.", answer:"$y'=\\frac{-\\sin x}{\\cos x}=-\\tan x$"},
          {q:"Usa diferenciación logarítmica para derivar $y=x^x$.", hint:"Toma $\\ln y=x\\ln x$.", answer:"$\\frac{y'}{y}=\\ln x+x\\cdot\\frac{1}{x}=\\ln x+1\\Rightarrow y'=x^x(\\ln x+1)$"}
        ]
      },
      { id:"5_4", num:"5.4", title:"Funciones exponenciales: derivación e integración", icon:"eˣ",
        summary:"La función exponencial e^x es la única función (salvo múltiplos) que es su propia derivada.",
        content:`
<h4>La función $e^x$</h4>
<p>El número de Euler $e\\approx2.71828...$ se define como $\\lim_{n\\to\\infty}(1+1/n)^n$.</p>
<p>La clave: $\\frac{d}{dx}[e^x]=e^x$. Esta propiedad única la hace fundamental en modelos de crecimiento y decaimiento.</p>

<h4>Derivadas</h4>
<ul>
  <li>$\\frac{d}{dx}[e^x]=e^x$</li>
  <li>$\\frac{d}{dx}[e^{u}]=e^u\\cdot u'$ (regla de la cadena)</li>
  <li>$\\frac{d}{dx}[a^x]=a^x\\ln a$ (base general)</li>
  <li>$\\frac{d}{dx}[a^u]=a^u\\ln a\\cdot u'$</li>
</ul>

<h4>Integrales</h4>
<ul>
  <li>$\\int e^x\\,dx=e^x+C$</li>
  <li>$\\int e^u\\,du=e^u+C$ (sustitución)</li>
  <li>$\\int a^x\\,dx=\\frac{a^x}{\\ln a}+C$</li>
</ul>

<h4>Crecimiento y decaimiento exponencial</h4>
<p>La ecuación diferencial $y'=ky$ tiene solución $y=Ce^{kt}$.</p>
<ul>
  <li>$k>0$: <strong>crecimiento exponencial</strong> (población, interés compuesto).</li>
  <li>$k<0$: <strong>decaimiento exponencial</strong> (desintegración radiactiva).</li>
</ul>
<p>Tiempo de vida media: $t_{1/2}=\\frac{\\ln 2}{|k|}$.</p>`,
        exercises:[
          {q:"Deriva $y=e^{x^2}$.", hint:"Regla de la cadena, $u=x^2$.", answer:"$y'=2xe^{x^2}$"},
          {q:"Calcula $\\int xe^{x^2}\\,dx$.", hint:"$u=x^2$, $du=2x\\,dx$.", answer:"$\\frac{1}{2}\\int e^u\\,du=\\frac{1}{2}e^{x^2}+C$"},
          {q:"Una bacteria se duplica cada 3 horas. Si hay 100 bacterias inicialmente, ¿cuántas hay a las 9 horas?", hint:"$y=100\\cdot2^{t/3}$.", answer:"$y(9)=100\\cdot2^{9/3}=100\\cdot2^3=800$ bacterias."}
        ]
      }
    ]
  },
  {
    id: "6", num: "6", title: "Ecuaciones diferenciales", color: "#16a085",
    sections: [
      { id:"6_1", num:"6.1", title:"Campos direccionales y método de Euler", icon:"🧭",
        summary:"Los campos direccionales visualizan todas las soluciones posibles de una EDO. El método de Euler las aproxima numéricamente.",
        content:`
<h4>Ecuaciones diferenciales ordinarias (EDO)</h4>
<p>Una EDO de primer orden es una ecuación del tipo $\\frac{dy}{dx}=F(x,y)$. Una <strong>solución</strong> es una función $y=\\phi(x)$ tal que $\\phi'(x)=F(x,\\phi(x))$.</p>

<h4>Campo direccional</h4>
<p>En cada punto $(x,y)$ del plano se dibuja un pequeño segmento con pendiente $F(x,y)$. El conjunto de todos estos segmentos forma el <strong>campo de pendientes</strong>. Las soluciones son curvas que siguen el campo en todo momento.</p>

<h4>Método de Euler (aproximación numérica)</h4>
<p>Partiendo de $(x_0,y_0)$, avanzamos en pasos de tamaño $h$:</p>
<p>$$y_{n+1}=y_n+h\\cdot F(x_n,y_n), \\quad x_{n+1}=x_n+h$$</p>
<p>Cada paso usa la tangente en el punto actual para predecir el siguiente. El error global es $O(h)$ (de primer orden).</p>

<h4>Error y precisión</h4>
<p>Pasos más pequeños ($h$ menor) dan mayor precisión pero requieren más cómputo. Métodos de Runge-Kutta de orden 4 (RK4) son mucho más precisos con el mismo $h$.</p>`,
        exercises:[
          {q:"Usa el método de Euler con $h=0.1$ para aproximar $y(0.2)$ si $y'=x+y$ y $y(0)=1$.", hint:"Dos pasos: de $x=0$ a $x=0.1$, luego a $x=0.2$.", answer:"$y_1=1+0.1(0+1)=1.1$; $y_2=1.1+0.1(0.1+1.1)=1.1+0.12=1.22$."},
          {q:"Si $y'=-y$ y $y(0)=3$, ¿cuál es la solución exacta? Aplica un paso de Euler con $h=0.5$.", hint:"La EDO tiene solución exacta $Ce^{-x}$. Compara con la aproximación.", answer:"Exacta: $y=3e^{-x}$. Euler: $y_1=3+0.5(-3)=3-1.5=1.5$. Exacto: $y(0.5)=3e^{-0.5}\\approx1.82$. Error: $\\approx0.32$."}
        ]
      },
      { id:"6_3", num:"6.3", title:"Separación de variables", icon:"÷",
        summary:"Técnica para resolver EDO que permite separar la variable dependiente de la independiente para integrar cada lado por separado.",
        content:`
<h4>¿Cuándo se puede usar?</h4>
<p>Cuando la EDO tiene la forma $\\frac{dy}{dx}=g(x)\\cdot h(y)$, es decir, el lado derecho es un producto de una función de $x$ por una función de $y$.</p>

<h4>Procedimiento</h4>
<ol>
  <li>Reescribe: $\\frac{dy}{h(y)}=g(x)\\,dx$.</li>
  <li>Integra ambos lados: $\\int\\frac{dy}{h(y)}=\\int g(x)\\,dx$.</li>
  <li>Obtén la solución <strong>implícita</strong>.</li>
  <li>Si es posible, despeja $y$ (solución <strong>explícita</strong>).</li>
  <li>Aplica <strong>condición inicial</strong> para determinar la constante $C$.</li>
</ol>

<h4>Ejemplo: decaimiento radiactivo</h4>
<p>$\\frac{dN}{dt}=-kN$ → separa: $\\frac{dN}{N}=-k\\,dt$ → integra: $\\ln|N|=-kt+C_1$ → despeja: $N=N_0e^{-kt}$.</p>

<h4>Solución singular</h4>
<p>Al dividir por $h(y)$ podemos perder soluciones donde $h(y)=0$. Siempre verifica si $y=c$ (constante tal que $h(c)=0$) es solución.</p>`,
        exercises:[
          {q:"Resuelve $\\frac{dy}{dx}=\\frac{x}{y}$ con $y(0)=2$.", hint:"Separa: $y\\,dy=x\\,dx$, integra.", answer:"$\\frac{y^2}{2}=\\frac{x^2}{2}+C$. Con $y(0)=2$: $2=0+C\\Rightarrow C=2$. Solución: $y=\\sqrt{x^2+4}$."},
          {q:"Resuelve $y'=y^2$ con $y(0)=1$.", hint:"Separa: $y^{-2}dy=dx$.", answer:"$-y^{-1}=x+C$. Con $y(0)=1$: $C=-1$. Solución: $y=\\frac{1}{1-x}$. (Diverge en $x=1$: solución de 'tiempo de explosión'.)"}
        ]
      }
    ]
  },
  {
    id: "7", num: "7", title: "Aplicaciones de la integral", color: "#d35400",
    sections: [
      { id:"7_1", num:"7.1", title:"Área entre dos curvas", icon:"📐",
        summary:"El área entre dos curvas se calcula integrando la diferencia de la función superior menos la inferior.",
        content:`
<h4>Fórmula general</h4>
<p>$$A=\\int_a^b [f(x)-g(x)]\\,dx$$</p>
<p>donde $f(x)\\geq g(x)$ en todo $[a,b]$. Si hay intersecciones, divide el intervalo.</p>

<h4>Pasos para calcular el área</h4>
<ol>
  <li>Encuentra los puntos de intersección resolviendo $f(x)=g(x)$.</li>
  <li>Determina cuál curva está encima en cada subintervalo.</li>
  <li>Integra $f-g$ (superior menos inferior) en cada subintervalo.</li>
  <li>Suma los valores absolutos de las integrales parciales.</li>
</ol>

<h4>Integración respecto a $y$</h4>
<p>A veces es más sencillo integrar horizontalmente (respecto a $y$):</p>
<p>$$A=\\int_c^d [x_{\\text{der}}(y)-x_{\\text{izq}}(y)]\\,dy$$</p>
<p>Útil cuando las curvas son de la forma $x=f(y)$, o cuando el área se describe mejor por filas horizontales.</p>`,
        exercises:[
          {q:"Halla el área entre $y=x^2$ y $y=x$ en $[0,1]$.", hint:"$x\\geq x^2$ en $[0,1]$.", answer:"$A=\\int_0^1(x-x^2)\\,dx=[x^2/2-x^3/3]_0^1=1/2-1/3=1/6$."},
          {q:"Halla el área entre $y=x^2$ e $y=2x$ (región cerrada).", hint:"Primero encuentra los puntos de intersección resolviendo $x^2=2x$.", answer:"$x^2=2x\\Rightarrow x=0,2$. $A=\\int_0^2(2x-x^2)\\,dx=[x^2-x^3/3]_0^2=4-8/3=4/3$."}
        ]
      },
      { id:"7_2", num:"7.2", title:"Volumen: método de discos", icon:"🎯",
        summary:"El volumen de un sólido de revolución se obtiene integrando el área de secciones circulares transversales.",
        content:`
<h4>Idea general: secciones transversales</h4>
<p>$V=\\int_a^b A(x)\\,dx$ donde $A(x)$ es el área de la sección transversal perpendicular al eje $x$ en la posición $x$.</p>

<h4>Método del disco (revolución alrededor del eje x)</h4>
<p>Si se gira $y=f(x)\\geq0$ alrededor del eje $x$, cada sección es un círculo de radio $f(x)$:</p>
<p>$$V=\\pi\\int_a^b [f(x)]^2\\,dx$$</p>

<h4>Método de la arandela</h4>
<p>Si hay un hueco interior (radio exterior $R(x)$, radio interior $r(x)$):</p>
<p>$$V=\\pi\\int_a^b \\left([R(x)]^2-[r(x)]^2\\right)\\,dx$$</p>

<h4>Método de la cáscara cilíndrica (shell)</h4>
<p>Alternativa usando cilindros concéntricos cuando integrar respecto a $y$ es más sencillo:</p>
<p>$$V=2\\pi\\int_a^b x\\cdot f(x)\\,dx$$</p>
<p>(Para revolución alrededor del eje $y$, con $f(x)\\geq0$ y $0\\leq a<b$.)</p>`,
        exercises:[
          {q:"Halla el volumen al rotar $y=\\sqrt{x}$, $0\\leq x\\leq 4$, alrededor del eje x.", hint:"$V=\\pi\\int_0^4 x\\,dx$.", answer:"$V=\\pi[x^2/2]_0^4=\\pi\\cdot 8=8\\pi$."},
          {q:"Usa el método de la arandela para el volumen al rotar la región entre $y=\\sqrt{x}$ y $y=x^2$ alrededor del eje x.", hint:"Radio exterior: $\\sqrt{x}$, radio interior: $x^2$. Intersección en $x=0,1$.", answer:"$V=\\pi\\int_0^1(x-x^4)\\,dx=\\pi[x^2/2-x^5/5]_0^1=\\pi(1/2-1/5)=3\\pi/10$."}
        ]
      }
    ]
  },
  {
    id: "8", num: "8", title: "Técnicas de integración y regla de L'Hôpital", color: "#c0392b",
    sections: [
      { id:"8_2", num:"8.2", title:"Integración por partes", icon:"✂️",
        summary:"Técnica basada en la derivada del producto. Ideal para integrales de la forma ∫u dv = uv − ∫v du.",
        content:`
<h4>Origen: derivada del producto invertida</h4>
<p>$(uv)'=u'v+uv'$ → integra → $uv=\\int u'v\\,dx+\\int uv'\\,dx$ → reorganiza:</p>
<p>$$\\int u\\,dv = uv - \\int v\\,du$$</p>

<h4>Regla ILATE para elegir $u$</h4>
<p>Elige $u$ como la función que aparece más a la <strong>izquierda</strong> en esta lista:</p>
<p><strong>I</strong>nversa trigonométrica → <strong>L</strong>ogarítmica → <strong>A</strong>lgebraica → <strong>T</strong>rigonométrica → <strong>E</strong>xponencial</p>
<p>El resto es $dv$. Recuerda que $v$ debe ser integrable.</p>

<h4>Casos especiales</h4>
<ul>
  <li><strong>Aplicación repetida</strong>: $\\int x^n e^x\\,dx$ requiere $n$ aplicaciones.</li>
  <li><strong>Ciclo de regreso</strong>: $\\int e^x\\sin x\\,dx$ produce la misma integral; despeja algebraicamente.</li>
  <li><strong>Tabular (DI)</strong>: para aplicaciones repetidas, organiza derivadas e integrales en tabla.</li>
</ul>`,
        exercises:[
          {q:"Calcula $\\int x e^x\\,dx$.", hint:"$u=x$, $dv=e^x\\,dx$.", answer:"$uv-\\int v\\,du=xe^x-e^x+C=e^x(x-1)+C$"},
          {q:"Calcula $\\int x\\cos x\\,dx$.", hint:"$u=x$, $dv=\\cos x\\,dx$.", answer:"$x\\sin x-\\int\\sin x\\,dx=x\\sin x+\\cos x+C$"},
          {q:"Calcula $\\int \\ln x\\,dx$.", hint:"$u=\\ln x$, $dv=dx$.", answer:"$x\\ln x-\\int x\\cdot\\frac{1}{x}\\,dx=x\\ln x-x+C=x(\\ln x-1)+C$"}
        ]
      },
      { id:"8_7", num:"8.7", title:"Regla de L'Hôpital", icon:"🏥",
        summary:"Permite calcular límites de formas indeterminadas 0/0 o ∞/∞ derivando numerador y denominador.",
        content:`
<h4>Enunciado y condición</h4>
<p>Si $f$ y $g$ son diferenciables cerca de $c$, $g'(x)\\neq 0$ allí, y el límite $\\lim_{x\\to c}\\frac{f(x)}{g(x)}$ produce la forma $\\tfrac{0}{0}$ o $\\tfrac{\\infty}{\\infty}$, entonces:</p>
<p>$$\\lim_{x\\to c}\\frac{f(x)}{g(x)}=\\lim_{x\\to c}\\frac{f'(x)}{g'(x)}$$</p>
<p><strong>Error común:</strong> Aplicar la regla cuando NO hay forma indeterminate; verificar primero mediante sustitución directa.</p>

<h4>Las 7 formas indeterminadas</h4>
<table style="width:100%;border-collapse:collapse;font-size:0.93em;">
  <tr style="background:var(--bg3)"><th style="padding:6px;border:1px solid var(--border)">Forma</th><th style="padding:6px;border:1px solid var(--border)">Conversión para L'Hôpital</th></tr>
  <tr><td style="padding:6px;border:1px solid var(--border)">$0/0$ o $\\infty/\\infty$</td><td style="padding:6px;border:1px solid var(--border)">Aplicar directamente</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:6px;border:1px solid var(--border)">$0\\cdot\\infty$</td><td style="padding:6px;border:1px solid var(--border)">Reescribir: $f\\cdot g=\\frac{f}{1/g}$ o $\\frac{g}{1/f}$</td></tr>
  <tr><td style="padding:6px;border:1px solid var(--border)">$\\infty-\\infty$</td><td style="padding:6px;border:1px solid var(--border)">Combinar fracciones o racionalizar</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:6px;border:1px solid var(--border)">$1^\\infty,\\;0^0,\\;\\infty^0$</td><td style="padding:6px;border:1px solid var(--border)">Tomar $\\ln$: $\\lim\\ln y=\\lim g\\ln f$, aplica L'Hôpital, luego $y=e^L$</td></tr>
</table>

<h4>Ejemplo: forma $1^\\infty$</h4>
<p>$\\lim_{x\\to\\infty}\\left(1+\\tfrac{1}{x}\\right)^x$. Sea $y=(1+1/x)^x$, entonces $\\ln y=x\\ln(1+1/x)=\\frac{\\ln(1+1/x)}{1/x}\\to\\frac{0}{0}$.</p>
<p>L'Hôpital: derivada numerador $=\\frac{-1/x^2}{1+1/x}$, derivada denominador $=-1/x^2$. Ratio $\\to 1$. Por tanto $y\\to e^1=e$.</p>`,
        exercises:[
          {q:"Calcula $\\lim_{x\\to 0}\\frac{\\sin x}{x}$ usando L'Hôpital.", hint:"Forma 0/0.", answer:"$\\lim_{x\\to 0}\\frac{\\cos x}{1}=1$"},
          {q:"Calcula $\\lim_{x\\to\\infty}\\frac{x^2}{e^x}$.", hint:"Forma $\\infty/\\infty$. Aplica dos veces.", answer:"$\\lim\\frac{2x}{e^x}=\\lim\\frac{2}{e^x}=0$"},
          {q:"Calcula $\\lim_{x\\to 0^+}x\\ln x$ (forma $0\\cdot\\infty$).", hint:"Reescribe como $\\ln x/(1/x)$.", answer:"$\\lim_{x\\to 0^+}\\frac{\\ln x}{1/x}=\\lim\\frac{1/x}{-1/x^2}=\\lim(-x)=0$"}
        ]
      }
    ]
  },
  {
    id: "9", num: "9", title: "Series infinitas", color: "#2980b9",
    sections: [
      { id:"9_1", num:"9.1", title:"Sucesiones", icon:"…",
        summary:"Una sucesión es una lista ordenada de números. Estudiamos su convergencia.",
        content:`
<h4>Definición formal de convergencia</h4>
<p>$\\{a_n\\}$ <strong>converge</strong> a $L$ si: para todo $\\varepsilon>0$ existe $N$ tal que si $n>N$ entonces $|a_n-L|<\\varepsilon$. Se escribe $\\lim_{n\\to\\infty}a_n=L$.</p>
<p>Si ningún límite finito existe, la sucesión <strong>diverge</strong>.</p>

<h4>Sucesiones monótonas y acotadas</h4>
<p><strong>Teorema:</strong> Toda sucesión monótona (creciente o decreciente) y acotada es convergente.</p>
<ul>
  <li><strong>Creciente:</strong> $a_{n+1}\\geq a_n$ para todo $n$.</li>
  <li><strong>Acotada superiormente:</strong> existe $M$ con $a_n\\leq M$.</li>
</ul>

<h4>Sucesiones importantes</h4>
<table style="width:100%;border-collapse:collapse;font-size:0.92em;">
  <tr style="background:var(--bg3)"><th style="padding:6px;border:1px solid var(--border)">Sucesión</th><th style="padding:6px;border:1px solid var(--border)">Comportamiento</th></tr>
  <tr><td style="padding:6px;border:1px solid var(--border)">$1/n$</td><td style="padding:6px;border:1px solid var(--border)">Converge a 0</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:6px;border:1px solid var(--border)">$r^n,\\;|r|<1$</td><td style="padding:6px;border:1px solid var(--border)">Converge a 0</td></tr>
  <tr><td style="padding:6px;border:1px solid var(--border)">$r^n,\\;r>1$</td><td style="padding:6px;border:1px solid var(--border)">Diverge a $\\infty$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:6px;border:1px solid var(--border)">$(-1)^n$</td><td style="padding:6px;border:1px solid var(--border)">Diverge (oscila)</td></tr>
  <tr><td style="padding:6px;border:1px solid var(--border)">$(1+1/n)^n$</td><td style="padding:6px;border:1px solid var(--border)">Converge a $e$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:6px;border:1px solid var(--border)">$n!/n^n$</td><td style="padding:6px;border:1px solid var(--border)">Converge a 0 (por Stirling)</td></tr>
</table>

<h4>Teorema del emparedado (Squeeze)</h4>
<p>Si $b_n\\leq a_n\\leq c_n$ y $\\lim b_n=\\lim c_n=L$, entonces $\\lim a_n=L$.</p>
<p><strong>Ejemplo:</strong> $a_n=\\frac{\\sin n}{n}$. Como $-1/n\\leq\\frac{\\sin n}{n}\\leq 1/n$ y ambos tienden a 0, se concluye $\\lim a_n=0$.</p>`,
        exercises:[
          {q:"Determina si $a_n=\\frac{n}{n+1}$ converge.", hint:"Calcula el límite cuando $n\\to\\infty$.", answer:"$\\lim_{n\\to\\infty}\\frac{n}{n+1}=\\lim\\frac{1}{1+1/n}=1$. Converge a 1."},
          {q:"¿Converge $a_n=(-1)^n\\frac{1}{n}$?", hint:"Aplica la definición o el teorema del valor absoluto.", answer:"Sí: $|a_n|=1/n\\to 0$, por tanto $a_n\\to 0$."},
          {q:"Demuestra que $\\{2^n/n!\\}$ converge a 0.", hint:"Muestra que la sucesión es decreciente y acotada inferiormente por 0 para $n\\geq 3$.", answer:"Para $n\\geq 3$, $a_{n+1}/a_n=2/(n+1)<1$, es decreciente y acotada por 0, luego converge. El límite es 0."}
        ]
      },
      { id:"9_2", num:"9.2", title:"Series y convergencia", icon:"Σ∞",
        summary:"Una serie es la suma de los términos de una sucesión. La convergencia se determina con la sucesión de sumas parciales.",
        content:`
<h4>Definición: sumas parciales</h4>
<p>Dada $\\sum_{n=1}^\\infty a_n$, la <strong>$k$-ésima suma parcial</strong> es $S_k=a_1+a_2+\\cdots+a_k$. La serie converge a $S$ si $\\lim_{k\\to\\infty}S_k=S$.</p>

<h4>Serie geométrica</h4>
<p>$$\\sum_{n=0}^\\infty ar^n=\\frac{a}{1-r}, \\quad |r|<1 \\quad\\text{(diverge si }|r|\\geq 1)$$</p>

<h4>Criterios de convergencia</h4>
<table style="width:100%;border-collapse:collapse;font-size:0.91em;">
  <tr style="background:var(--bg3)"><th style="padding:6px;border:1px solid var(--border)">Criterio</th><th style="padding:6px;border:1px solid var(--border)">Condición de convergencia</th></tr>
  <tr><td style="padding:6px;border:1px solid var(--border)">Término $n$-ésimo</td><td style="padding:6px;border:1px solid var(--border)">Si $\\lim a_n\\neq 0$ → diverge. (Si $=0$, inconcluso)</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:6px;border:1px solid var(--border)">$p$-series</td><td style="padding:6px;border:1px solid var(--border)">$\\sum 1/n^p$ converge $\\iff p>1$</td></tr>
  <tr><td style="padding:6px;border:1px solid var(--border)">Comparación directa</td><td style="padding:6px;border:1px solid var(--border)">$0\\leq a_n\\leq b_n$: si $\\sum b_n$ converge → $\\sum a_n$ converge</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:6px;border:1px solid var(--border)">Razón (ratio test)</td><td style="padding:6px;border:1px solid var(--border)">$L=\\lim|a_{n+1}/a_n|$: $L<1$ → conv.; $L>1$ → div.; $L=1$ → incon.</td></tr>
  <tr><td style="padding:6px;border:1px solid var(--border)">Raíz (root test)</td><td style="padding:6px;border:1px solid var(--border)">$L=\\lim\\sqrt[n]{|a_n|}$: mismas reglas que la razón</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:6px;border:1px solid var(--border)">Alternante</td><td style="padding:6px;border:1px solid var(--border)">$\\sum(-1)^n b_n$: converge si $b_{n+1}\\leq b_n$ y $b_n\\to 0$</td></tr>
</table>

<h4>Serie armónica (diverge)</h4>
<p>$\\sum_{n=1}^\\infty\\frac{1}{n}$ diverge, aunque $a_n\\to 0$. Esto ilustra que $\\lim a_n=0$ es <em>necesario</em> pero no <em>suficiente</em>.</p>`,
        exercises:[
          {q:"Suma la serie $\\sum_{n=0}^\\infty \\frac{1}{3^n}$.", hint:"Serie geométrica con $a=1$, $r=1/3$.", answer:"$\\frac{1}{1-1/3}=\\frac{1}{2/3}=\\frac{3}{2}$"},
          {q:"¿Converge $\\sum_{n=1}^\\infty\\frac{n}{n^2+1}$?", hint:"Compara con $\\sum 1/n$ (p-series con $p=1$).", answer:"Por comparación asintótica con $1/n$, la serie diverge."},
          {q:"Aplica el criterio de la razón a $\\sum\\frac{n!}{n^n}$.", hint:"Calcula $|a_{n+1}/a_n|$ y simplifica.", answer:"$|a_{n+1}/a_n|=\\frac{(n+1)!}{(n+1)^{n+1}}\\cdot\\frac{n^n}{n!}=\\left(\\frac{n}{n+1}\\right)^n\\to 1/e<1$. Converge."}
        ]
      },
      { id:"9_7", num:"9.7", title:"Polinomios de Taylor y aproximaciones", icon:"🏗️",
        summary:"Un polinomio de Taylor aproxima una función usando sus derivadas en un punto.",
        content:`
<h4>Polinomio de Taylor en $x=c$</h4>
<p>$$P_n(x)=\\sum_{k=0}^n\\frac{f^{(k)}(c)}{k!}(x-c)^k=f(c)+f'(c)(x-c)+\\frac{f''(c)}{2!}(x-c)^2+\\cdots$$</p>
<p>Cuando $c=0$ se llama <strong>polinomio de Maclaurin</strong>.</p>

<h4>Error de aproximación (residuo de Lagrange)</h4>
<p>El error de un polinomio de grado $n$ satisface:</p>
<p>$$|R_n(x)|\\leq\\frac{M}{(n+1)!}|x-c|^{n+1}$$</p>
<p>donde $M=\\max|f^{(n+1)}|$ en el intervalo entre $c$ y $x$.</p>

<h4>Series de Maclaurin esenciales</h4>
<table style="width:100%;border-collapse:collapse;font-size:0.91em;">
  <tr style="background:var(--bg3)"><th style="padding:6px;border:1px solid var(--border)">Función</th><th style="padding:6px;border:1px solid var(--border)">Serie de Maclaurin</th><th style="padding:6px;border:1px solid var(--border)">Radio</th></tr>
  <tr><td style="padding:6px;border:1px solid var(--border)">$e^x$</td><td style="padding:6px;border:1px solid var(--border)">$\\displaystyle\\sum_{n=0}^\\infty\\frac{x^n}{n!}=1+x+\\frac{x^2}{2!}+\\cdots$</td><td style="padding:6px;border:1px solid var(--border)">$\\infty$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:6px;border:1px solid var(--border)">$\\sin x$</td><td style="padding:6px;border:1px solid var(--border)">$\\displaystyle\\sum_{n=0}^\\infty\\frac{(-1)^n x^{2n+1}}{(2n+1)!}=x-\\frac{x^3}{6}+\\cdots$</td><td style="padding:6px;border:1px solid var(--border)">$\\infty$</td></tr>
  <tr><td style="padding:6px;border:1px solid var(--border)">$\\cos x$</td><td style="padding:6px;border:1px solid var(--border)">$\\displaystyle\\sum_{n=0}^\\infty\\frac{(-1)^n x^{2n}}{(2n)!}=1-\\frac{x^2}{2}+\\cdots$</td><td style="padding:6px;border:1px solid var(--border)">$\\infty$</td></tr>
  <tr style="background:var(--bg3)"><td style="padding:6px;border:1px solid var(--border)">$\\ln(1+x)$</td><td style="padding:6px;border:1px solid var(--border)">$\\displaystyle\\sum_{n=1}^\\infty\\frac{(-1)^{n+1}x^n}{n}=x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\cdots$</td><td style="padding:6px;border:1px solid var(--border)">$(-1,1]$</td></tr>
  <tr><td style="padding:6px;border:1px solid var(--border)">$\\frac{1}{1-x}$</td><td style="padding:6px;border:1px solid var(--border)">$\\displaystyle\\sum_{n=0}^\\infty x^n=1+x+x^2+\\cdots$</td><td style="padding:6px;border:1px solid var(--border)">$(-1,1)$</td></tr>
</table>

<h4>Aplicaciones</h4>
<ul>
  <li>Cálculo de límites difíciles: $\\lim_{x\\to 0}\\frac{\\sin x-x}{x^3}$, sustituye serie → $\\lim\\frac{-x^3/6+\\cdots}{x^3}=-\\tfrac{1}{6}$.</li>
  <li>Integración de funciones sin antiderivada elemental: $\\int e^{-x^2}\\,dx$.</li>
  <li>Soluciones aproximadas de ecuaciones diferenciales.</li>
</ul>`,
        exercises:[
          {q:"Escribe el polinomio de Maclaurin de grado 4 para $\\cos x$.", hint:"Usa derivadas sucesivas evaluadas en 0.", answer:"$P_4(x)=1-\\frac{x^2}{2!}+\\frac{x^4}{4!}=1-\\frac{x^2}{2}+\\frac{x^4}{24}$"},
          {q:"Usa la serie de Maclaurin de $e^x$ para aproximar $e^{0.1}$ con error $<0.0001$.", hint:"Estima cuántos términos necesitas con la cota de Lagrange.", answer:"$P_3(0.1)=1+0.1+0.005+0.000167\\approx 1.10517$. El error del término de grado 4 es $0.1^4/24\\approx4.2\\times10^{-6}<0.0001$. Suficientes 3 términos."},
          {q:"Calcula $\\lim_{x\\to 0}\\frac{e^x-1-x}{x^2}$ usando series de Taylor.", hint:"Sustituye $e^x=1+x+x^2/2+\\cdots$.", answer:"$\\frac{(1+x+x^2/2+\\cdots)-1-x}{x^2}=\\frac{x^2/2+\\cdots}{x^2}\\to\\frac{1}{2}$"}
        ]
      }
    ]
  }
];

/* =============================================
   QUIZ QUESTIONS  (opción múltiple)
   ============================================= */
const QUIZ_QUESTIONS = [
  // --- CAPÍTULO P ---
  { id:1, chapter:"P", chapterName:"Preparación", difficulty:"easy",
    q:"¿Cuál es la distancia entre los puntos $(1,2)$ y $(4,6)$?",
    options:["3","5","6","7"], correct:1, explanation:"$d=\\sqrt{(4-1)^2+(6-2)^2}=\\sqrt{9+16}=\\sqrt{25}=5$" },
  { id:2, chapter:"P", chapterName:"Preparación", difficulty:"easy",
    q:"¿Cuál es la pendiente de la recta que pasa por $(-1,3)$ y $(2,-3)$?",
    options:["−2","2","−6","6"], correct:0, explanation:"$m=\\frac{-3-3}{2-(-1)}=\\frac{-6}{3}=-2$" },
  { id:3, chapter:"P", chapterName:"Preparación", difficulty:"medium",
    q:"El dominio de $f(x)=\\sqrt{9-x^2}$ es:",
    options:["$[-3,3]$","$(−\\infty,3)$","$[0,3]$","$\\mathbb{R}$"], correct:0, explanation:"$9-x^2\\geq 0\\Rightarrow x^2\\leq 9\\Rightarrow -3\\leq x\\leq 3$" },
  { id:4, chapter:"P", chapterName:"Preparación", difficulty:"medium",
    q:"¿Cuál de estas funciones es par?",
    options:["$f(x)=x^3$","$f(x)=\\sin x$","$f(x)=x^4-x^2$","$f(x)=x^5+x$"], correct:2,
    explanation:"$f(-x)=(-x)^4-(-x)^2=x^4-x^2=f(x)$. Es par." },

  // --- CAPÍTULO 1 ---
  { id:5, chapter:"1", chapterName:"Límites", difficulty:"easy",
    q:"$\\lim_{x\\to 2}(3x^2-1)=$",
    options:["11","5","10","12"], correct:0, explanation:"Sustitución directa: $3(4)-1=11$." },
  { id:6, chapter:"1", chapterName:"Límites", difficulty:"easy",
    q:"$\\lim_{x\\to 0}\\frac{\\sin x}{x}=$",
    options:["0","indefinido","1","∞"], correct:2, explanation:"Este es uno de los límites trigonométricos fundamentales." },
  { id:7, chapter:"1", chapterName:"Límites", difficulty:"medium",
    q:"$\\lim_{x\\to 3}\\frac{x^2-9}{x-3}=$",
    options:["0","6","3","No existe"], correct:1, explanation:"Factorizando: $\\frac{(x-3)(x+3)}{x-3}=x+3\\xrightarrow{x\\to3}6$" },
  { id:8, chapter:"1", chapterName:"Límites", difficulty:"medium",
    q:"¿Cuáles condiciones se necesitan para que $f$ sea continua en $c$?",
    options:["Solo que $f(c)$ exista","$f(c)$ exista y el límite exista","$f(c)$ exista, el límite exista, y sean iguales","Solo que el límite exista"], correct:2,
    explanation:"Las tres condiciones de continuidad son necesarias y suficientes." },
  { id:9, chapter:"1", chapterName:"Límites", difficulty:"hard",
    q:"$\\lim_{x\\to 0}\\frac{1-\\cos x}{x^2}=$",
    options:["1","0","$\\frac{1}{2}$","−1"], correct:2,
    explanation:"Usando L'Hôpital dos veces o el límite conocido $\\frac{1-\\cos x}{x^2}\\to\\frac{1}{2}$." },
  { id:10, chapter:"1", chapterName:"Límites", difficulty:"hard",
    q:"¿La función $f(x)=\\frac{|x|}{x}$ tiene límite en $x=0$?",
    options:["Sí, el límite es 1","Sí, el límite es 0","No, los límites laterales difieren","Sí, el límite es −1"], correct:2,
    explanation:"$\\lim_{x\\to0^+}=1$ y $\\lim_{x\\to0^-}=-1$. Los límites laterales son distintos." },

  // --- CAPÍTULO 2 ---
  { id:11, chapter:"2", chapterName:"Derivación", difficulty:"easy",
    q:"$\\frac{d}{dx}[x^5]=$",
    options:["$x^4$","$5x^4$","$5x^5$","$4x^5$"], correct:1, explanation:"Regla de la potencia: $nx^{n-1}=5x^4$." },
  { id:12, chapter:"2", chapterName:"Derivación", difficulty:"easy",
    q:"$\\frac{d}{dx}[\\sin x]=$",
    options:["$\\cos x$","$-\\cos x$","$-\\sin x$","$\\sec^2 x$"], correct:0, explanation:"Derivada básica del seno." },
  { id:13, chapter:"2", chapterName:"Derivación", difficulty:"medium",
    q:"$\\frac{d}{dx}[x^2\\cos x]=$",
    options:["$2x\\cos x + x^2\\sin x$","$2x\\cos x - x^2\\sin x$","$-2x\\sin x$","$2x\\sin x$"], correct:1,
    explanation:"Regla del producto: $(x^2)'\\cos x + x^2(\\cos x)'=2x\\cos x-x^2\\sin x$." },
  { id:14, chapter:"2", chapterName:"Derivación", difficulty:"medium",
    q:"$\\frac{d}{dx}[(3x+2)^4]=$",
    options:["$4(3x+2)^3$","$12(3x+2)^3$","$3(3x+2)^3$","$(3x+2)^3$"], correct:1,
    explanation:"Regla de la cadena: $4(3x+2)^3\\cdot 3 = 12(3x+2)^3$." },
  { id:15, chapter:"2", chapterName:"Derivación", difficulty:"hard",
    q:"Si $y=\\frac{\\sin x}{x}$, entonces $y'=$",
    options:["$\\frac{\\cos x}{x}$","$\\frac{x\\cos x-\\sin x}{x^2}$","$\\frac{x\\cos x+\\sin x}{x^2}$","$\\cos x$"], correct:1,
    explanation:"Regla del cociente: $\\frac{(\\cos x)(x)-(\\sin x)(1)}{x^2}=\\frac{x\\cos x-\\sin x}{x^2}$." },
  { id:16, chapter:"2", chapterName:"Derivación", difficulty:"hard",
    q:"Halla $\\frac{dy}{dx}$ implícitamente para $x^2+y^2=25$.",
    options:["$-\\frac{x}{y}$","$\\frac{x}{y}$","$-\\frac{y}{x}$","$\\frac{y}{x}$"], correct:0,
    explanation:"$2x+2y\\frac{dy}{dx}=0\\Rightarrow\\frac{dy}{dx}=-\\frac{x}{y}$." },

  // --- CAPÍTULO 3 ---
  { id:17, chapter:"3", chapterName:"Aplicaciones derivada", difficulty:"easy",
    q:"Si $f'(c)=0$ y $f''(c)>0$, entonces en $x=c$ hay un:",
    options:["Máximo relativo","Mínimo relativo","Punto de inflexión","No se puede determinar"], correct:1,
    explanation:"Criterio de la segunda derivada: cóncava hacia arriba implica mínimo." },
  { id:18, chapter:"3", chapterName:"Aplicaciones derivada", difficulty:"medium",
    q:"¿Cuántos números críticos tiene $f(x)=x^3-3x$?",
    options:["0","1","2","3"], correct:2,
    explanation:"$f'(x)=3x^2-3=0\\Rightarrow x=\\pm1$. Dos números críticos." },
  { id:19, chapter:"3", chapterName:"Aplicaciones derivada", difficulty:"medium",
    q:"La función $f(x)=e^x$ es cóncava:",
    options:["Hacia abajo para todo x","Hacia arriba para todo x","Hacia arriba solo para x > 0","Hacia abajo solo para x > 0"], correct:1,
    explanation:"$f''(x)=e^x>0$ para todo x." },
  { id:20, chapter:"3", chapterName:"Aplicaciones derivada", difficulty:"hard",
    q:"¿Qué dimensiones maximizan el área de un rectángulo inscrito en un semicírculo de radio $r$?",
    options:["$2r \\times r$","$r\\sqrt{2}\\times\\frac{r}{\\sqrt{2}}$","$r \\times r$","No se puede maximizar"], correct:1,
    explanation:"El rectángulo óptimo tiene base $r\\sqrt{2}$ y altura $r/\\sqrt{2}$, área $r^2$." },

  // --- CAPÍTULO 4 ---
  { id:21, chapter:"4", chapterName:"Integración", difficulty:"easy",
    q:"$\\int 6x^2\\,dx=$",
    options:["$2x^3$","$2x^3+C$","$12x+C$","$3x^3+C$"], correct:1,
    explanation:"$\\frac{6x^3}{3}+C=2x^3+C$." },
  { id:22, chapter:"4", chapterName:"Integración", difficulty:"easy",
    q:"$\\int_0^1 2x\\,dx=$",
    options:["0","1","2","4"], correct:1,
    explanation:"$[x^2]_0^1=1-0=1$." },
  { id:23, chapter:"4", chapterName:"Integración", difficulty:"medium",
    q:"$\\int\\cos(2x)\\,dx=$",
    options:["$\\sin(2x)+C$","$-\\sin(2x)+C$","$\\frac{\\sin(2x)}{2}+C$","$2\\sin(2x)+C$"], correct:2,
    explanation:"Sustitución $u=2x$: $\\int\\cos u\\frac{du}{2}=\\frac{\\sin(2x)}{2}+C$." },
  { id:24, chapter:"4", chapterName:"Integración", difficulty:"medium",
    q:"El Teorema Fundamental del Cálculo establece que $\\frac{d}{dx}\\int_a^x f(t)\\,dt=$",
    options:["$f(a)$","$f(x)-f(a)$","$f(x)$","$F(x)$"], correct:2,
    explanation:"Primera parte del TFC." },
  { id:25, chapter:"4", chapterName:"Integración", difficulty:"hard",
    q:"$\\int x\\sqrt{x^2+1}\\,dx=$",
    options:["$\\frac{(x^2+1)^{3/2}}{3}+C$","$\\frac{(x^2+1)^{1/2}}{2}+C$","$\\sqrt{x^2+1}+C$","$(x^2+1)^{3/2}+C$"], correct:0,
    explanation:"$u=x^2+1$, $du=2x\\,dx$: $\\int u^{1/2}\\frac{du}{2}=\\frac{u^{3/2}}{3}+C$." },

  // --- CAPÍTULO 5 ---
  { id:26, chapter:"5", chapterName:"Log/Exp/Trascendentes", difficulty:"easy",
    q:"$\\frac{d}{dx}[\\ln x]=$",
    options:["$x$","$\\frac{1}{x}$","$e^x$","$\\ln x$"], correct:1, explanation:"Derivada del logaritmo natural." },
  { id:27, chapter:"5", chapterName:"Log/Exp/Trascendentes", difficulty:"medium",
    q:"$\\int e^{3x}\\,dx=$",
    options:["$e^{3x}+C$","$3e^{3x}+C$","$\\frac{e^{3x}}{3}+C$","$e^{3x+1}+C$"], correct:2,
    explanation:"$u=3x$, $du=3dx$: $\\int e^u\\frac{du}{3}=\\frac{e^{3x}}{3}+C$." },

  // --- CAPÍTULO 8 ---
  { id:28, chapter:"8", chapterName:"Técnicas de integración", difficulty:"medium",
    q:"Para calcular $\\int x e^x\\,dx$ por partes, la mejor elección es:",
    options:["$u=e^x$, $dv=x\\,dx$","$u=x$, $dv=e^x\\,dx$","$u=x$, $dv=x\\,dx$","$u=xe^x$, $dv=dx$"], correct:1,
    explanation:"Regla ILATE: algebraica antes que exponencial. $u=x$, $dv=e^x\\,dx$." },
  { id:29, chapter:"8", chapterName:"Técnicas de integración", difficulty:"hard",
    q:"$\\lim_{x\\to\\infty}\\frac{x^3}{e^x}$ usando L'Hôpital es:",
    options:["$\\infty$","1","0","3"], correct:2,
    explanation:"Aplicando L'Hôpital 3 veces: el denominador $e^x$ domina sobre cualquier potencia." },

  // --- CAPÍTULO 9 ---
  { id:30, chapter:"9", chapterName:"Series infinitas", difficulty:"medium",
    q:"La serie $\\sum_{n=0}^\\infty \\left(\\frac{2}{3}\\right)^n$ converge a:",
    options:["1","3","2","No converge"], correct:1,
    explanation:"Serie geométrica con $a=1$, $r=2/3$: suma $=\\frac{1}{1-2/3}=3$." },
  { id:31, chapter:"9", chapterName:"Series infinitas", difficulty:"hard",
    q:"El polinomio de Maclaurin de grado 3 para $\\sin x$ es:",
    options:["$1-x^2/2+x^4/24$","$x-x^3/6$","$x+x^3/6$","$1+x+x^2/2+x^3/6$"], correct:1,
    explanation:"$\\sin x=x-\\frac{x^3}{3!}+\\cdots=x-\\frac{x^3}{6}+\\cdots$" }
];

/* =============================================
   GAMES DATA
   ============================================= */
const MATCH_DERIVATIVES = [
  { fn:"$x^n$", der:"$nx^{n-1}$" },
  { fn:"$\\sin x$", der:"$\\cos x$" },
  { fn:"$\\cos x$", der:"$-\\sin x$" },
  { fn:"$e^x$", der:"$e^x$" },
  { fn:"$\\ln x$", der:"$1/x$" },
  { fn:"$\\tan x$", der:"$\\sec^2 x$" }
];

const FILL_BLANKS = [
  { before:"$\\int x^n\\,dx = $", blank:"$\\frac{x^{n+1}}{n+1}$", after:"$+ C$", hint:"Regla de potencias inversa" },
  { before:"$\\frac{d}{dx}[\\tan x] = $", blank:"$\\sec^2 x$", after:"", hint:"Derivada de tangente" },
  { before:"$\\lim_{x\\to 0}\\frac{\\sin x}{x} = $", blank:"$1$", after:"", hint:"Límite trigonométrico fundamental" },
  { before:"$(fg)' = $", blank:"$f'g + fg'$", after:"", hint:"Regla del producto" },
  { before:"$\\int e^x\\,dx = $", blank:"$e^x$", after:"$+ C$", hint:"Función que es su propia derivada" }
];

const LIMIT_RUSH = [
  { q:"$\\lim_{x\\to 3}(x^2+1)$", options:["10","11","9","12"], correct:0 },
  { q:"$\\lim_{x\\to 2}\\frac{x^2-4}{x-2}$", options:["4","2","0","∞"], correct:0 },
  { q:"$\\lim_{x\\to 0}\\frac{\\sin 2x}{x}$", options:["1","2","0","∞"], correct:1 },
  { q:"$\\lim_{x\\to\\infty}\\frac{3x}{x+1}$", options:["0","1","3","∞"], correct:2 },
  { q:"$\\lim_{x\\to 1}(x^3-2x+1)$", options:["0","1","2","−1"], correct:0 },
  { q:"$\\lim_{x\\to 0}\\cos x$", options:["0","1","−1","∞"], correct:1 }
];

const TRUE_FALSE = [
  { stmt:"Toda función diferenciable es continua.", answer:true, explanation:"Si $f$ es diferenciable en $c$, entonces es continua en $c$." },
  { stmt:"Toda función continua es diferenciable.", answer:false, explanation:"$|x|$ es continua en 0 pero no diferenciable." },
  { stmt:"$\\lim_{x\\to c}f(x)=f(c)$ implica continuidad.", answer:true, explanation:"Precisamente esa es la definición de continuidad." },
  { stmt:"Si $f'(c)=0$ entonces $c$ es un extremo relativo.", answer:false, explanation:"Puede ser punto de inflexión: ej. $f(x)=x^3$ en $x=0$." },
  { stmt:"La derivada de $e^x$ es $e^x$.", answer:true, explanation:"La función exponencial es su propia derivada." },
  { stmt:"$\\int_a^b f(x)\\,dx = \\int_b^a f(x)\\,dx$", answer:false, explanation:"$\\int_a^b=-\\int_b^a$. Diferencia de signo." },
  { stmt:"Si $\\lim_{n\\to\\infty}a_n=0$, la serie $\\sum a_n$ converge.", answer:false, explanation:"La serie armónica $\\sum 1/n$ diverge aunque $1/n\\to0$." },
  { stmt:"Toda serie geométrica con $|r|<1$ converge.", answer:true, explanation:"Su suma es $a/(1-r)$." }
];

const RULE_SORT = {
  categories: ["Derivación", "Integración"],
  items: [
    { expr:"$\\frac{d}{dx}[x^n]=nx^{n-1}$", category:"Derivación" },
    { expr:"$\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C$", category:"Integración" },
    { expr:"$(f\\cdot g)'=f'g+fg'$", category:"Derivación" },
    { expr:"$\\int e^u\\,du=e^u+C$", category:"Integración" },
    { expr:"$\\frac{d}{dx}[\\sin x]=\\cos x$", category:"Derivación" },
    { expr:"$\\int \\cos x\\,dx=\\sin x+C$", category:"Integración" }
  ]
};

/* =============================================
   ACHIEVEMENTS
   ============================================= */
const ACHIEVEMENTS = [
  { id:"first_correct", icon:"🌱", name:"Primera sangre", desc:"Responde tu primera pregunta correctamente.", unlock: s => s.totalCorrect >= 1 },
  { id:"streak3", icon:"🔥", name:"Racha x3", desc:"Responde 3 preguntas seguidas correctas.", unlock: s => s.streak >= 3 },
  { id:"streak5", icon:"⚡", name:"En llamas", desc:"Racha de 5 correctas.", unlock: s => s.streak >= 5 },
  { id:"score100", icon:"💯", name:"Centenario", desc:"Acumula 100 puntos.", unlock: s => s.totalPoints >= 100 },
  { id:"score500", icon:"🏆", name:"Élite", desc:"Acumula 500 puntos.", unlock: s => s.totalPoints >= 500 },
  { id:"quiz10", icon:"📝", name:"Diez de diez", desc:"Completa un quiz de 10 preguntas.", unlock: s => s.quizzesCompleted >= 1 },
  { id:"games3", icon:"🎮", name:"Jugador", desc:"Juega 3 minijuegos.", unlock: s => s.gamesPlayed >= 3 },
  { id:"perfect", icon:"✨", name:"Perfección", desc:"Completa un quiz con 100% de precisión.", unlock: s => s.lastQuizPerfect === true },
  { id:"chapters3", icon:"📚", name:"Explorador", desc:"Abre 3 temas diferentes.", unlock: s => s.topicsOpened >= 3 }
];
