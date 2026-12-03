import styled from 'styled-components';

const Content = styled.div`
  max-width: 70ch;

  h2 {
    margin-top: ${({ theme }) => theme.spacing(8)};
  }

  p,
  li {
    color: ${({ theme }) => theme.colors.textMuted};
    line-height: 1.6;
  }

  ul {
    padding-left: ${({ theme }) => theme.spacing(5)};
  }
`;

/** Legal text is kept in Danish. It describes what the app does today: everything is stored in the browser. */
export function Privacy() {
  return (
    <Content>
      <h1>Privatlivspolitik</h1>
      <p>
        Denne side beskriver, hvilke oplysninger Tidsrejsen behandler, når du bruger sitet, og
        hvorfor.
      </p>

      <h2>Hvad gemmes i din browser</h2>
      <p>
        Når du ikke er logget ind, gemmes følgende lokalt i din browser (localStorage), og bliver
        der, indtil du sletter det:
      </p>
      <ul>
        <li>Dit valgte tema (pergament, lys eller mørk) og sprog (dansk eller engelsk)</li>
        <li>Dine favoritter og dine ratings (1-5) af begivenheder og personer</li>
        <li>Samlinger, du opretter, redigerer eller sletter</li>
        <li>Om du har set cookie-banneret</li>
        <li>
          Din login-session fra Supabase, hvis du logger ind (nødvendig for at holde dig logget ind)
        </li>
      </ul>
      <p>
        Der bruges ingen marketing- eller tracking-cookies. Hvis du rydder browserens data for
        sitet, slettes ovenstående, og du bliver logget ud.
      </p>

      <h2>Login med Google</h2>
      <p>
        Hvis du logger ind med Google, behandler vi dit navn, din e-mailadresse og et unikt
        bruger-id fra Google. Login håndteres af Supabase Auth, som gemmer din session i din
        browser. Oplysningerne bruges kun til at identificere din konto. Du kan logge ud på siden
        Log ind, og du kan til enhver tid få slettet din konto ved at kontakte os.
      </p>

      <h2>Eksterne kilder</h2>
      <p>
        Indhold om begivenheder, personer, billeder, museumsgenstande, bøger og lande hentes direkte
        fra åbne API'er: Wikipedia, Wikimedia Commons, The Met Museum, Open Library, REST Countries,
        OpenStreetMap (kort og stedsnavne) og History API (begivenheder på denne dag). Din browser
        sender forespørgsler direkte til disse tjenester, som behandler dem efter deres egne vilkår.
      </p>

      <h2>Geolokation</h2>
      <p>
        Funktionen "Historie nær mig" beder kun om din placering, når du selv klikker på knappen.
        Din placering bruges til at finde Wikipedia-artikler inden for 10 km, og den sendes til
        Wikipedias API i den forbindelse. Vi gemmer ikke din placering.
      </p>

      <h2>Dine rettigheder</h2>
      <p>
        Du kan til enhver tid slette dine lokale data ved at rydde webstedets data i din browser.
        Har du spørgsmål, kan du skrive til{' '}
        <a href="mailto:kontakt@tidsrejsen.dk">kontakt@tidsrejsen.dk</a>.
      </p>
    </Content>
  );
}
