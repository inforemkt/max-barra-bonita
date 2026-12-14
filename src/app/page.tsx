import {
  CurrentYear,
  OpeningStatus,
  RevealAnimations,
  WhatsAppClickTracking,
} from "@/components/site-behavior";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import structuredData from "@/data/structured-data.json";

function OfferLink() {
  const message =
    "Olá! Gostaria de saber se vocês cobrem uma oferta da concorrência no Barra Bonita.";
  return (
    <a
      className="inline-block"
      href={`https://wa.me/5521972101919?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener"
    >
      Envie a oferta pelo WhatsApp
    </a>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <RevealAnimations />
      <WhatsAppClickTracking />
      <header>
        <div className="wrap">
          <a href="#topo" aria-label="Drogaria Max Barra Bonita, início">
            <img
              src="/imagens/logo-barra-bonita.png"
              width="360"
              height="128"
              style={{ aspectRatio: "360 / 128", objectFit: "contain" }}
              alt="Drogarias Max Barra Bonita"
            />
          </a>
          <nav className="nav" aria-label="Seções do site">
            <a href="#produtos">Produtos</a>
            <a href="#como-pedir">Como pedir</a>
            <a href="#onde">Onde estamos</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <a
            className="btn btn-p"
            href="https://wa.me/5521972101919?text=ol%C3%A1%2C%20vim%20do%20google%20e%20gostaria%20de%20fazer%20um%20pedido"
            target="_blank"
            rel="noopener"
          >
            <WhatsAppIcon />
            <span>Pedir pelo WhatsApp</span>
          </a>
        </div>
      </header>

      <main id="topo">
        <p className="aviso">
          🎉 Inauguração 17/12 · Morador do Barra Bonita e arredores tem 10% de
          desconto e entrega grátis, sem taxa.
        </p>
        <div className="hero">
          <div className="wrap">
            <div>
              <OpeningStatus />
              <h1>
                Farmácia com entrega em <em>até 30 minutos</em> no Barra Bonita
              </h1>
              <p className="sub">
                Na Drogaria Max Barra Bonita, você encontra vitaminas, produtos
                de higiene, beleza e muito mais. Peça pelo WhatsApp.
              </p>
              <div className="acoes">
                <a
                  className="btn"
                  href="https://wa.me/5521972101919?text=ol%C3%A1%2C%20vim%20do%20google%20e%20gostaria%20de%20fazer%20um%20pedido"
                  target="_blank"
                  rel="noopener"
                >
                  <WhatsAppIcon />
                  <span>Pedir pelo WhatsApp</span>
                </a>
                <a className="btn-g" href="#onde">
                  Ver horário e endereço
                </a>
              </div>
              <p className="micro">
                <strong>Cobrimos ofertas da concorrência</strong> para moradores
                do Barra Bonita. <OfferLink /> para a gente conferir.
              </p>
            </div>
            <div className="foto">
              <img
                src="/imagens/fachada-barra-bonita-whatsapp.png"
                width="1086"
                height="1448"
                alt="Fachada da Drogaria Max Barra Bonita no Absolutto Business Towers, Recreio"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        <div className="wrap">
          <div className="faixa">
            <div>
              <b>Segunda a sexta</b>
              <span>7h às 23h</span>
            </div>
            <div>
              <b>Sáb, dom e feriados</b>
              <span>8h às 22h</span>
            </div>
            <div>
              <b>Endereço</b>
              <span>
                Av. das Américas, 19005 · Absolutto Business Towers · Recreio
              </span>
            </div>
          </div>
        </div>

        <section id="produtos">
          <div className="wrap">
            <div className="topo-sec">
              <span className="tag">O que você encontra</span>
              <h2>Tudo para cuidar de você e da sua família</h2>
              <p>
                Variedade e bom preço em um só lugar, com atendimento de quem
                conhece a vizinhança.
              </p>
            </div>
            <ul className="grid c3">
              <li className="card cat reveal">
                <span className="cat-ico">
                  <svg
                    viewBox="0 0 48 48"
                    width="40"
                    height="40"
                    aria-hidden="true"
                  >
                    <rect
                      x="13"
                      y="6"
                      width="22"
                      height="8"
                      rx="3"
                      fill="#d4121d"
                    />
                    <rect
                      x="10"
                      y="14"
                      width="28"
                      height="28"
                      rx="8"
                      fill="#9fd3f0"
                      stroke="#0046a5"
                      strokeWidth="3"
                    />
                    <path
                      d="M19 22l5 12 5-12"
                      fill="none"
                      stroke="#0046a5"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <h3>Vitaminas e suplementos</h3>
                <p>
                  Para reforçar a rotina de cuidado com você e com a sua
                  família.
                </p>
              </li>
              <li className="card cat reveal">
                <span className="cat-ico">
                  <svg
                    viewBox="0 0 48 48"
                    width="40"
                    height="40"
                    aria-hidden="true"
                  >
                    <rect
                      x="17"
                      y="4"
                      width="14"
                      height="9"
                      rx="3"
                      fill="#d4121d"
                    />
                    <path
                      d="M15 15h18v6l3 4v14a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V25l3-4z"
                      fill="#9fd3f0"
                      stroke="#0046a5"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <circle cx="24" cy="32" r="4" fill="#fff" />
                  </svg>
                </span>
                <h3>Beleza e dermocosméticos</h3>
                <p>
                  Cuidados com a pele e o cabelo, das marcas que você já
                  conhece.
                </p>
              </li>
              <li className="card cat reveal">
                <span className="cat-ico">
                  <svg
                    viewBox="0 0 48 48"
                    width="40"
                    height="40"
                    aria-hidden="true"
                  >
                    <path
                      d="M24 5c7 9 12 15 12 22a12 12 0 0 1-24 0c0-7 5-13 12-22z"
                      fill="#9fd3f0"
                      stroke="#0046a5"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M18 29a6 6 0 0 0 6 6"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <h3>Higiene pessoal</h3>
                <p>Tudo para o banho, a higiene bucal e o dia a dia da casa.</p>
              </li>
              <li className="card cat reveal">
                <span className="cat-ico">
                  <svg
                    viewBox="0 0 48 48"
                    width="40"
                    height="40"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 40C8 20 20 8 40 8c0 20-12 32-32 32z"
                      fill="#9fd3f0"
                      stroke="#0046a5"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8 40L28 20"
                      stroke="#0046a5"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <h3>Produtos naturais</h3>
                <p>Opções naturais para quem busca mais bem-estar.</p>
              </li>
              <li className="card cat cat-cta reveal">
                <span className="cat-ico">
                  <svg
                    viewBox="0 0 48 48"
                    width="40"
                    height="40"
                    aria-hidden="true"
                  >
                    <circle
                      cx="24"
                      cy="24"
                      r="19"
                      fill="#fff"
                      stroke="#fff"
                      strokeWidth="3"
                    />
                    <path
                      d="M18 19a6 6 0 1 1 9 5c-2 1.3-3 2.4-3 4.5"
                      fill="none"
                      stroke="#d4121d"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <circle cx="24" cy="35" r="2.3" fill="#d4121d" />
                  </svg>
                </span>
                <h3>Não achou o que precisa?</h3>
                <p>
                  Pergunte pelo WhatsApp. A gente confere o que tem na loja e
                  responde rapidinho.
                </p>
                <a
                  className="link-claro"
                  href="https://wa.me/5521972101919?text=ol%C3%A1%2C%20vim%20do%20google%20e%20gostaria%20de%20fazer%20um%20pedido"
                  target="_blank"
                  rel="noopener"
                >
                  Perguntar agora &rarr;
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section className="passos" id="como-pedir">
          <div className="wrap">
            <div className="topo-sec">
              <span className="tag">Como pedir</span>
              <h2>Como pedir delivery na Drogaria Max</h2>
              <p>Em três passos o seu pedido já está a caminho.</p>
            </div>
            <ol
              className="grid c3"
              style={{ listStyle: "none", margin: 0, padding: 0 }}
            >
              <li className="passo reveal">
                <i>1</i>
                <h3>Chame no WhatsApp</h3>
                <p>Toque no botão e a conversa já abre com a nossa equipe.</p>
              </li>
              <li className="passo reveal">
                <i>2</i>
                <h3>Diga o que precisa</h3>
                <p>
                  Escreva o nome do produto ou mande uma foto da embalagem, e
                  passe seu endereço.
                </p>
              </li>
              <li className="passo reveal">
                <i>3</i>
                <h3>Receba em casa</h3>
                <p>
                  No Barra Bonita, entregamos em até 30 minutos. Para outros
                  endereços, consulte o prazo pelo WhatsApp.
                </p>
              </li>
            </ol>
            <div className="acoes">
              <a
                className="btn"
                href="https://wa.me/5521972101919?text=ol%C3%A1%2C%20vim%20do%20google%20e%20gostaria%20de%20fazer%20um%20pedido"
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon />
                <span>Fazer meu pedido agora</span>
              </a>
            </div>
          </div>
        </section>

        <section id="porque">
          <div className="wrap">
            <div className="topo-sec">
              <span className="tag">Por que a Max</span>
              <h2>Qualidade, confiança e atendimento humano</h2>
              <p>Mais do que vender, a gente quer cuidar do seu bem-estar.</p>
            </div>
            <ul className="grid c2">
              <li className="card por reveal">
                <span className="por-num">
                  30<small>min</small>
                </span>
                <div>
                  <h3>Entrega no Barra Bonita</h3>
                  <p>Peça pelo WhatsApp e receba em até 30 minutos.</p>
                </div>
              </li>
              <li className="card por reveal">
                <span className="por-num">
                  +<small></small>
                </span>
                <div>
                  <h3>Farmacêutico à disposição</h3>
                  <p>
                    Orientação profissional para você escolher com segurança.
                  </p>
                </div>
              </li>
              <li className="card por reveal">
                <span className="por-num">
                  R$<small></small>
                </span>
                <div>
                  <h3>Cobrimos a concorrência</h3>
                  <p>
                    Mora no Barra Bonita? Envie a oferta pelo WhatsApp para
                    consultar as condições.
                  </p>
                </div>
              </li>
              <li className="card por reveal">
                <span className="por-num">
                  7h<small>–23h</small>
                </span>
                <div>
                  <h3>Aberto até tarde</h3>
                  <p>
                    De segunda a sexta até as 23h. Sábados, domingos e feriados
                    até as 22h.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="onde" id="onde">
          <div className="wrap">
            <div className="topo-sec">
              <span className="tag">Venha nos visitar</span>
              <h2>Drogaria Max Barra Bonita, no Recreio</h2>
              <p>
                A Drogaria Max Barra Bonita fica na Av. das Américas, 19005, no
                Absolutto Business Towers, Recreio, Rio de Janeiro. Abrimos de
                segunda a sexta, das 7h às 23h, e aos sábados, domingos e
                feriados, das 8h às 22h. Para pedidos, chame no WhatsApp (21)
                97210-1919.
              </p>
            </div>
            <div className="grid c2">
              <div className="info reveal">
                <h3>Endereço</h3>
                <p>
                  Av. das Américas, 19005
                  <br />
                  Absolutto Business Towers
                  <br />
                  Recreio, Rio de Janeiro – RJ
                </p>
                <h3>Horário de funcionamento</h3>
                <p>
                  Segunda a sexta: 7h às 23h
                  <br />
                  Sábado: 8h às 22h
                  <br />
                  Domingos e feriados: 8h às 22h
                </p>
                <h3>WhatsApp e telefone</h3>
                <p>
                  <a
                    href="https://wa.me/5521972101919?text=ol%C3%A1%2C%20vim%20do%20google%20e%20gostaria%20de%20fazer%20um%20pedido"
                    target="_blank"
                    rel="noopener"
                  >
                    (21) 97210-1919
                  </a>
                </p>
              </div>
              <div className="mapa reveal">
                <h3 style={{ fontSize: "1.5rem" }}>Como chegar</h3>
                <p>Abra o mapa no seu celular e siga a rota até a loja.</p>
                <a
                  className="btn-g"
                  href="https://www.google.com/maps/search/?api=1&amp;query=Av.+das+Am%C3%A9ricas%2C+19005%2C+Absolutto+Business+Towers%2C+Recreio%2C+Rio+de+Janeiro%2C+RJ"
                  target="_blank"
                  rel="noopener"
                >
                  Abrir no Google Maps
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="duvidas">
          <div className="wrap" style={{ maxWidth: "820px" }}>
            <div className="topo-sec">
              <span className="tag">Perguntas frequentes</span>
              <h2>Perguntas frequentes sobre a Drogaria Max</h2>
            </div>
            <details className="reveal">
              <summary>Onde fica a Drogaria Max Barra Bonita?</summary>
              <p>
                Ficamos na Av. das Américas, 19005, no Absolutto Business
                Towers, Recreio, Rio de Janeiro (RJ). Para chegar, use o botão
                “Abrir no Google Maps” nesta página.
              </p>
            </details>
            <details className="reveal">
              <summary>Qual o horário de funcionamento?</summary>
              <p>
                De segunda a sexta, das 7h às 23h. Aos sábados, domingos e
                feriados, das 8h às 22h.
              </p>
            </details>
            <details className="reveal">
              <summary>Morador do bairro tem desconto?</summary>
              <p>
                Tem. Moradores do Barra Bonita e arredores têm 10% de desconto e
                entrega grátis, sem taxa de entrega. Chame no WhatsApp (21)
                97210-1919 e informe seu endereço.
              </p>
            </details>
            <details className="reveal">
              <summary>Vocês cobrem ofertas da concorrência?</summary>
              <p>
                Sim, para moradores do Barra Bonita. <OfferLink /> para a equipe
                conferir se ela atende às condições de cobertura.
              </p>
            </details>
            <details className="reveal">
              <summary>Quanto tempo leva a entrega?</summary>
              <p>
                No Barra Bonita, entregamos em até 30 minutos. Para outras
                regiões, envie seu endereço pelo WhatsApp para consultar a
                disponibilidade e o prazo.
              </p>
            </details>
            <details className="reveal">
              <summary>Quais regiões vocês atendem?</summary>
              <p>
                Atendemos Barra Bonita, Recreio e regiões próximas. Mande seu
                endereço no WhatsApp e confirmamos se ele está na nossa área.
              </p>
            </details>
            <details className="reveal">
              <summary>Como faço meu pedido?</summary>
              <p>
                É simples: toque em “Pedir pelo WhatsApp”, diga o que você
                precisa e passe seu endereço. Se preferir, venha até a loja na
                Av. das Américas, 19005, no Absolutto Business Towers, Recreio.
              </p>
            </details>
            <details className="reveal">
              <summary>Tem farmacêutico para tirar dúvidas?</summary>
              <p>
                Tem sim. Nossa equipe conta com farmacêutico para orientar você
                na escolha dos produtos.
              </p>
            </details>
            <details className="reveal">
              <summary>Quais as formas de pagamento?</summary>
              <p>
                Pergunte no atendimento pelo WhatsApp e a gente te informa as
                opções disponíveis para o seu pedido.
              </p>
            </details>
          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <h2>Precisou, é só chamar</h2>
            <p>
              Faça seu pedido agora pelo WhatsApp e receba em casa com a rapidez
              e o cuidado da Drogaria Max.
            </p>
            <a
              className="btn"
              href="https://wa.me/5521972101919?text=ol%C3%A1%2C%20vim%20do%20google%20e%20gostaria%20de%20fazer%20um%20pedido"
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon />
              <span>Pedir pelo WhatsApp</span>
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div>
            <img
              src="/imagens/logo-barra-bonita.png"
              width="360"
              height="128"
              style={{ aspectRatio: "360 / 128", objectFit: "contain" }}
              alt="Drogarias Max Barra Bonita"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <p>
              Av. das Américas, 19005 – Absolutto Business Towers – Recreio, Rio
              de Janeiro – RJ
            </p>
            <p>
              WhatsApp:{" "}
              <a
                href="https://wa.me/5521972101919?text=ol%C3%A1%2C%20vim%20do%20google%20e%20gostaria%20de%20fazer%20um%20pedido"
                target="_blank"
                rel="noopener"
              >
                (21) 97210-1919
              </a>
            </p>
            <p className="legal">
              © <CurrentYear /> Drogaria Max Barra Bonita · CNPJ
              41.625.128/0001-28. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      <div className="fixa">
        <a
          className="btn"
          href="https://wa.me/5521972101919?text=ol%C3%A1%2C%20vim%20do%20google%20e%20gostaria%20de%20fazer%20um%20pedido"
          target="_blank"
          rel="noopener"
        >
          <WhatsAppIcon />
          <span>Pedir pelo WhatsApp</span>
        </a>
      </div>
    </>
  );
}
