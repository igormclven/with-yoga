"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ThemeProvider } from "@gympass/yoga";
import {
  ArrowRight,
  Calendar,
  CheckFilled,
  Heartbeat,
  Information,
  Play,
} from "@gympass/yoga-icons";
import {
  colors as yogaColors,
  fonts as yogaFonts,
  fontSizes as yogaFontSizes,
  radii as yogaRadii,
  spacing as yogaSpacing,
} from "@gympass/yoga-tokens";

import { CheckField } from "@/components/check-field";
import { LabeledSlider } from "@/components/labeled-slider";
import {
  Accordion,
  Avatar,
  Banner,
  BottomSheet,
  Box,
  Button,
  Card,
  Chips,
  Col,
  Container,
  Dialog,
  Divider,
  Drawer,
  Hide,
  Icon,
  Input,
  Popover,
  Progress,
  RadioGroup,
  Rating,
  Row,
  Skeleton,
  Snackbar,
  Stepper,
  Tag,
  Text,
  TextArea,
} from "@/lib/yoga-components";

const sections = [
  { id: "tipografia-layout", label: "Tipografía y layout" },
  { id: "botones-iconos", label: "Botones e iconos" },
  { id: "formularios", label: "Formularios" },
  { id: "datos-feedback", label: "Datos y feedback" },
  { id: "navegacion-overlays", label: "Navegación y overlays" },
  { id: "tema-tokens", label: "Tema y tokens" },
];

function DemoCard({
  title,
  subtitle,
  children,
  wide = false,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <article className={wide ? "demo-card demo-card-wide" : "demo-card"}>
      <div>
        <h3 className="demo-title">{title}</h3>
        {subtitle ? <p className="demo-subtitle">{subtitle}</p> : null}
      </div>
      {children}
    </article>
  );
}

function DecorativeCalendarIcon(props: { role?: string }) {
  return <Calendar aria-hidden="true" {...props} />;
}

function DecorativePlayIcon(props: { role?: string }) {
  return <Play aria-hidden="true" {...props} />;
}

function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="catalog-section"
      aria-labelledby={`${id}-title`}
    >
      <div className="catalog-section-header">
        <h2 id={`${id}-title`} className="catalog-section-title">
          {title}
        </h2>
        <p className="catalog-section-copy">{description}</p>
      </div>
      <div className="demo-grid">{children}</div>
    </section>
  );
}

const spacingTokens = yogaSpacing as unknown as Record<string, number>;
const radiiTokens = yogaRadii as unknown as Record<string, number>;
const fontSizeTokens = yogaFontSizes as unknown as Record<string, number>;

const colorSample = [
  "hope",
  "relax",
  "energy",
  "peace",
  "verve",
  "deepPurple",
  "stamina",
  "sand",
  "white",
] as const;

export function ShowcaseView() {
  const [inputValue, setInputValue] = useState("Marta Ríos");
  const [textareaValue, setTextareaValue] = useState(
    "Hoy me siento con energía y quiero reservar una sesión suave.",
  );
  const [checkboxChecked, setCheckboxChecked] = useState(true);
  const [radioValue, setRadioValue] = useState("si");
  const [sliderValues, setSliderValues] = useState<number[]>([3]);
  const [chipValues, setChipValues] = useState<string[]>(["yoga"]);
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  function toggleChip(value: string) {
    setChipValues((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
  }

  return (
    <div className="catalog-layout">
      <nav className="catalog-nav" aria-label="Secciones del catálogo">
        {sections.map((section) => (
          <a key={section.id} href={`#${section.id}`}>
            {section.label}
          </a>
        ))}
      </nav>

      <div>
        <Section
          id="tipografia-layout"
          title="Tipografía y layout"
          description="Jerarquía de texto, divisores y sistema de rejilla responsive de 12 columnas."
        >
          <DemoCard
            title="Text y Heading"
            subtitle="Variantes de texto y título con la tipografía Rubik del tema."
          >
            <div className="demo-stack">
              <Text.H3 as="h4">Un título para empezar</Text.H3>
              <Text.Body1>
                Body1 para textos principales. Una lectura cómoda para párrafos
                y descripciones.
              </Text.Body1>
              <Text.Body2>
                Body2 para textos secundarios y tarjetas compactas.
              </Text.Body2>
              <div className="demo-row">
                <Text.Caption>Caption</Text.Caption>
                <Text.Overline>Overline</Text.Overline>
                <Text.Tiny>Tiny</Text.Tiny>
              </div>
              <Divider />
            </div>
          </DemoCard>

          <DemoCard
            title="Box, Container, Row, Col y Hide"
            subtitle="Cajas con tokens de espaciado y color, y columnas que se adaptan al ancho."
          >
            <div className="demo-stack">
              <Box d="flex" flexWrap="wrap" gap="xsmall" style={{ gap: 8 }}>
                <Box p="small" bg="hope" color="white" borderRadius="small">
                  Box con token hope
                </Box>
                <Box p="small" bg="sand" color="stamina" borderRadius="small">
                  Box con token sand
                </Box>
                <Box p="small" bg="relax" color="white" borderRadius="small">
                  Box con token relax
                </Box>
              </Box>
              <Container fluid>
                <Row>
                  <Col xxs={12} md={4}>
                    <Box
                      p="xsmall"
                      bg="hope"
                      color="white"
                      borderRadius="small"
                    >
                      Col 4
                    </Box>
                  </Col>
                  <Col xxs={12} md={4}>
                    <Box
                      p="xsmall"
                      bg="relax"
                      color="white"
                      borderRadius="small"
                    >
                      Col 4
                    </Box>
                  </Col>
                  <Col xxs={12} md={4}>
                    <Box
                      p="xsmall"
                      bg="energy"
                      color="stamina"
                      borderRadius="small"
                    >
                      Col 4
                    </Box>
                  </Col>
                </Row>
              </Container>
              <Hide xxs>
                <p className="demo-note">
                  Este bloque usa <code>Hide xxs</code>: se oculta en móvil.
                </p>
              </Hide>
            </div>
          </DemoCard>
        </Section>

        <Section
          id="botones-iconos"
          title="Botones e iconos"
          description="Acciones principales y secundarias, estados de carga y el set de iconos de Yoga."
        >
          <DemoCard
            title="Button"
            subtitle="Primario, secundario, pequeño, con icono, deshabilitado y cargando."
          >
            <div className="demo-row">
              <Button>Reservar sesión</Button>
              <Button secondary>Ver detalles</Button>
              <Button small icon={DecorativeCalendarIcon}>
                Añadir al calendario
              </Button>
              <Button disabled>No disponible</Button>
              <Button secondary isLoading>
                Guardando
              </Button>
            </div>
            <p className="demo-note">
              <code>Button</code> admite <code>href</code> para renderizarse
              como enlace y <code>icon</code> con componentes de
              @gympass/yoga-icons.
            </p>
          </DemoCard>

          <DemoCard
            title="Icon"
            subtitle="Iconos decorativos por defecto; con title y ariaLabel pasan a ser accesibles."
          >
            <div className="demo-row">
              <Icon as={Heartbeat} size="large" fill="hope" />
              <Icon as={Calendar} size="large" fill="relax" />
              <Icon as={CheckFilled} size="large" fill="verve" />
              <Icon as={Information} size="large" fill="deep" />
              <Icon
                as={ArrowRight}
                size="large"
                fill="stamina"
                title="Ir al siguiente paso"
                ariaLabel="Siguiente"
              />
            </div>
            <p className="demo-note">
              Los iconos sin <code>title</code> llevan <code>aria-hidden</code>{" "}
              automáticamente.
            </p>
          </DemoCard>
        </Section>

        <Section
          id="formularios"
          title="Formularios y controles"
          description="Campos con etiquetas, ayuda y error; selección, rango y filtros interactivos."
        >
          <DemoCard
            title="Input"
            subtitle="Con valor, ayuda, longitud máxima y estado de error."
          >
            <div className="demo-stack">
              <Input
                label="Nombre"
                a11yId="demo-name"
                value={inputValue}
                onChange={(event: { target: { value: string } }) =>
                  setInputValue(event.target.value)
                }
                onClean={() => setInputValue("")}
                helper="Escribe tu nombre para la reserva"
                maxLength={30}
                full
              />
              <Input
                label="Email"
                a11yId="demo-email"
                value="no-es-un-email"
                error="Introduce un email válido"
                helper="Solo se usa como ejemplo visual"
                cleanable={false}
                full
              />
            </div>
          </DemoCard>

          <DemoCard
            title="TextArea"
            subtitle="Área de texto con contador de caracteres y ayuda."
          >
            <TextArea
              label="Notas del día"
              aria-label="Notas de ejemplo"
              value={textareaValue}
              onChange={(event: { target: { value: string } }) =>
                setTextareaValue(event.target.value)
              }
              maxLength={180}
              helper="Máximo 180 caracteres"
              full
            />
          </DemoCard>

          <DemoCard
            title="CheckField y RadioGroup"
            subtitle="Checkbox nativo estilizado y radios de Yoga con controles accesibles."
          >
            <div className="demo-stack">
              <CheckField
                label="Acepto recibir recordatorios de mis sesiones"
                checked={checkboxChecked}
                onChange={setCheckboxChecked}
                helper="Puedes cambiar esta preferencia cuando quieras"
              />
              <fieldset className="field-block">
                <legend className="field-label">
                  Frecuencia de recordatorios
                </legend>
                <RadioGroup
                  name="newsletter-demo"
                  selectedValue={radioValue}
                  onChange={(event: { target: { value: string } }) =>
                    setRadioValue(event.target.value)
                  }
                >
                  <label className="radio-inline">
                    <RadioGroup.Radio
                      value="si"
                      aria-label="Sí, una vez al día"
                    />
                    <span>Sí</span>
                  </label>
                  <label className="radio-inline">
                    <RadioGroup.Radio
                      value="no"
                      aria-label="No, prefiero no recibir recordatorios"
                    />
                    <span>No</span>
                  </label>
                </RadioGroup>
              </fieldset>
            </div>
          </DemoCard>

          <DemoCard
            title="Slider y Chips"
            subtitle="Rango con marcas y filtros seleccionables con estado local."
          >
            <div className="demo-stack">
              <div>
                <p className="field-label">
                  Nivel de energía: {sliderValues[0]}
                </p>
                <LabeledSlider
                  label="Nivel de energía"
                  min={1}
                  max={5}
                  snapped
                  values={sliderValues}
                  onChange={(value: number | number[]) => {
                    const next = Array.isArray(value) ? value[0] : value;
                    setSliderValues([Number(next)]);
                  }}
                  minLabel="Baja"
                  maxLabel="Alta"
                />
              </div>
              <div className="demo-row">
                {["yoga", "movilidad", "meditación"].map((item) => (
                  <Chips
                    key={item}
                    selected={chipValues.includes(item)}
                    onToggle={() => toggleChip(item)}
                    aria-pressed={chipValues.includes(item)}
                  >
                    {item}
                  </Chips>
                ))}
              </div>
              <p className="demo-note">
                Chips activos:{" "}
                <strong>{chipValues.join(", ") || "ninguno"}</strong>.
              </p>
            </div>
          </DemoCard>
        </Section>

        <Section
          id="datos-feedback"
          title="Datos y feedback"
          description="Tarjetas, etiquetas, valoraciones, progreso y mensajes para comunicar estado."
        >
          <DemoCard
            title="Card, Avatar y Tag"
            subtitle="Composición de una tarjeta de instructora."
          >
            <Card hasShadow={false} style={{ padding: 0 }}>
              <div className="demo-row" style={{ padding: 16 }}>
                <Avatar role="img" aria-label="Avatar de Marta Ríos">
                  MR
                </Avatar>
                <div>
                  <p className="strong">Marta Ríos</p>
                  <p className="small-text muted">
                    Instructora de yoga y descanso
                  </p>
                </div>
                <span style={{ marginLeft: "auto" }}>
                  <Tag variant="success" small>
                    Verificada
                  </Tag>
                </span>
              </div>
            </Card>
            <Card ribbon={{ text: "Nueva", variant: "hope" }}>
              <Card.Header>
                <Text.Body1 bold>Sesión destacada</Text.Body1>
              </Card.Header>
              <Card.Content>
                <Text.Body2 color="deep">
                  Yoga suave al amanecer · 30 min
                </Text.Body2>
              </Card.Content>
              <Card.Actions>
                <Button small icon={DecorativePlayIcon}>
                  Reservar
                </Button>
              </Card.Actions>
            </Card>
            <div className="demo-row">
              <Tag>Por defecto</Tag>
              <Tag variant="success" small>
                Éxito
              </Tag>
              <Tag variant="informative" small>
                Informativo
              </Tag>
              <Tag variant="attention" small>
                Atención
              </Tag>
            </div>
          </DemoCard>

          <DemoCard
            title="Rating"
            subtitle="Valoración de solo lectura; para interacción usa botones o radios."
          >
            <div className="demo-stack">
              <Rating value={4} readOnly />
              <div className="demo-row">
                <Rating value={4.5} readOnly />
                <span className="small-text muted">4,5 de 5</span>
              </div>
              <p className="demo-note">
                <code>Rating</code> interactivo funciona con ratón; si necesitas
                teclado, acompaña el valor con un control accesible.
              </p>
            </div>
          </DemoCard>

          <DemoCard
            title="Progress y Skeleton"
            subtitle="Progreso y estados de carga."
          >
            <div className="demo-stack">
              <div>
                <div className="row-wrap space-between small-text">
                  <span>Progreso semanal</span>
                  <span className="muted">4 de 7</span>
                </div>
                <Progress
                  value={4}
                  max={7}
                  variant="hope"
                  role="group"
                  aria-label="Progreso semanal: 4 de 7"
                />
              </div>
              <div>
                <div className="row-wrap space-between small-text">
                  <span>Progreso con etiqueta</span>
                  <span className="muted">60%</span>
                </div>
                <Progress
                  value={60}
                  max={100}
                  variant="relax"
                  role="group"
                  aria-label="Progreso: 60 por ciento"
                />
              </div>
              <div className="demo-stack" aria-hidden="true">
                <Skeleton type="text" variant="body1" />
                <Skeleton type="rectangular" height="48" />
                <Skeleton type="circular" width="48" height="48" />
              </div>
            </div>
          </DemoCard>

          <DemoCard
            title="Banner y Snackbar"
            subtitle="Mensajes informativos, de éxito y de atención."
          >
            <div className="demo-stack">
              <Banner
                variant="informative"
                icon={Information}
                message="Recuerda beber agua entre sesiones."
                primaryButton={{
                  label: "Recordármelo",
                  action: () => setBannerMessage("Recordatorio activado."),
                }}
              />
              <Banner
                variant="success"
                message="Tu check-in de hoy está guardado."
              />
              <Banner
                variant="attention"
                message="Esta es una demo: no se envían datos reales."
              />
              {bannerMessage ? (
                <p className="form-status" role="status">
                  {bannerMessage}
                </p>
              ) : null}
              <div className="demo-row">
                <Button secondary small onClick={() => setSnackbarOpen(true)}>
                  Mostrar Snackbar
                </Button>
              </div>
              <Snackbar
                open={snackbarOpen}
                message="Sesión reservada en modo demo."
                onClose={() => setSnackbarOpen(false)}
                ariaLabelClose="Cerrar aviso"
              />
            </div>
          </DemoCard>
        </Section>

        <Section
          id="navegacion-overlays"
          title="Navegación y overlays"
          description="Acordeón, pasos, popover, diálogo, panel lateral y hoja inferior."
        >
          <DemoCard
            title="Accordion"
            subtitle="Contenido desplegable con título y subtítulo."
          >
            <Accordion
              title="¿Cómo se guardan mis datos?"
              subtitle="Solo en este navegador con localStorage"
              expanded
            >
              <Accordion.Content>
                <Text.Body2 color="deep">
                  La demo no tiene backend. Al recargar la página se recuperan
                  tus check-ins y reservas desde el almacenamiento local.
                </Text.Body2>
              </Accordion.Content>
            </Accordion>
          </DemoCard>

          <DemoCard
            title="Stepper"
            subtitle="Pasos con navegación anterior y siguiente."
          >
            <Stepper activeStep={step} className="stepper-demo">
              <Stepper.Step label="Check-in">
                <Text.Body2>Paso 1: registra cómo llegas hoy.</Text.Body2>
              </Stepper.Step>
              <Stepper.Step label="Sesión">
                <Text.Body2>
                  Paso 2: elige una actividad que te apetezca.
                </Text.Body2>
              </Stepper.Step>
              <Stepper.Step label="Reserva">
                <Text.Body2>
                  Paso 3: guarda tu plaza de demostración.
                </Text.Body2>
              </Stepper.Step>
            </Stepper>
            <div className="demo-row">
              <Button
                secondary
                small
                disabled={step === 0}
                onClick={() => setStep((current) => Math.max(0, current - 1))}
              >
                Anterior
              </Button>
              <Button
                small
                disabled={step === 2}
                onClick={() => setStep((current) => Math.min(2, current + 1))}
              >
                Siguiente
              </Button>
            </div>
          </DemoCard>

          <DemoCard
            title="Popover"
            subtitle="Se abre al pulsar y se cierra al hacer clic fuera."
          >
            <Popover
              title="Consejo de uso"
              description="Usa Popover para explicaciones breves y contextuales. Para acciones largas, mejor Dialog o Drawer."
              position="bottom-start"
              a11yId="demo-popover"
            >
              <span className="button-link secondary small">
                Mostrar consejo
              </span>
            </Popover>
          </DemoCard>

          <DemoCard
            title="Dialog, Drawer y BottomSheet"
            subtitle="Overlays con foco atrapado y cierre con Escape."
            wide
          >
            <div className="demo-row">
              <Button onClick={() => setDialogOpen(true)}>Abrir Dialog</Button>
              <Button secondary onClick={() => setDrawerOpen(true)}>
                Abrir Drawer
              </Button>
              <Button secondary onClick={() => setSheetOpen(true)}>
                Abrir BottomSheet
              </Button>
            </div>

            {dialogOpen ? (
              <Dialog
                dialogId="demo-dialog"
                isOpen
                onClose={() => setDialogOpen(false)}
                closeLabel="Cerrar diálogo de ejemplo"
                aria-labelledby="demo-dialog-title"
                aria-describedby="demo-dialog-content"
              >
                <Dialog.Header id="demo-dialog-title">
                  Diálogo de ejemplo
                </Dialog.Header>
                <Dialog.Content id="demo-dialog-content">
                  Usa Dialog para confirmaciones o formularios breves. El foco
                  se mantiene dentro y vuelve al botón al cerrar.
                </Dialog.Content>
                <Dialog.Footer>
                  <Button secondary onClick={() => setDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setDialogOpen(false)}>
                    Entendido
                  </Button>
                </Dialog.Footer>
              </Dialog>
            ) : null}

            {drawerOpen ? (
              <Drawer
                dialogId="demo-drawer"
                isOpen
                onClose={() => setDrawerOpen(false)}
                closeLabel="Cerrar panel lateral"
                aria-labelledby="demo-drawer-title"
              >
                <Drawer.Header>
                  <Text.H4 as="h2" id="demo-drawer-title">
                    Panel lateral
                  </Text.H4>
                </Drawer.Header>
                <Drawer.Content>
                  Ideal para filtros, detalles o navegación secundaria en
                  escritorio y móvil.
                </Drawer.Content>
                <Drawer.Footer>
                  <Button onClick={() => setDrawerOpen(false)}>Cerrar</Button>
                </Drawer.Footer>
              </Drawer>
            ) : null}

            {sheetOpen ? (
              <BottomSheet
                dialogId="demo-sheet"
                isOpen
                onClose={() => setSheetOpen(false)}
                aria-labelledby="demo-sheet-title"
              >
                <BottomSheet.Header id="demo-sheet-title">
                  Hoja inferior
                </BottomSheet.Header>
                <BottomSheet.Content>
                  Un patrón cómodo para móvil. Se cierra desde el botón o
                  tocando fuera.
                </BottomSheet.Content>
                <BottomSheet.Footer>
                  <Button onClick={() => setSheetOpen(false)}>Cerrar</Button>
                </BottomSheet.Footer>
              </BottomSheet>
            ) : null}
          </DemoCard>
        </Section>

        <Section
          id="tema-tokens"
          title="Tema y tokens"
          description="Paleta, tipografía, espaciado y radios de Yoga; tema personalizado frente al tema oficial."
        >
          <DemoCard
            title="Colores"
            subtitle="Tokens principales de Yoga Design System."
            wide
          >
            <div className="token-swatches">
              {colorSample.map((name) => {
                const value = yogaColors[name];
                return (
                  <div className="swatch" key={name}>
                    <div
                      className="swatch-color"
                      style={{ backgroundColor: value }}
                    />
                    <div className="swatch-meta">
                      <span className="swatch-name">{name}</span>
                      <span>{value}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </DemoCard>

          <DemoCard
            title="Tema personalizado vs. tema oficial"
            subtitle="El tema raíz usa primary=hope; el tema por defecto usa primary=vibin."
          >
            <div className="demo-stack">
              <div>
                <p className="field-label mb-sm">Tema de la plantilla</p>
                <div className="demo-row">
                  <Button>Botón primario</Button>
                  <Button secondary>Secundario</Button>
                </div>
              </div>
              <div>
                <p className="field-label mb-sm">Tema oficial de Yoga</p>
                <ThemeProvider>
                  <div className="demo-row">
                    <Button>Botón primario</Button>
                    <Button secondary>Secundario</Button>
                  </div>
                </ThemeProvider>
              </div>
              <p className="demo-note">
                El tema de la plantilla se crea con <code>createTheme</code> en{" "}
                <code>lib/theme.ts</code> y se pasa a{" "}
                <code>&lt;ThemeProvider theme=&#123;brandTheme&#125;&gt;</code>.
              </p>
            </div>
          </DemoCard>

          <DemoCard
            title="Espaciado, radios y tipografía"
            subtitle="Escalas disponibles en @gympass/yoga-tokens."
            wide
          >
            <div className="token-list">
              {Object.entries(spacingTokens)
                .filter(([key]) => Number.isNaN(Number(key)))
                .slice(0, 8)
                .map(([key, value]) => (
                  <div className="token-item" key={key}>
                    <strong>{key}</strong>
                    <div>{value}px</div>
                  </div>
                ))}
              {Object.entries(radiiTokens)
                .filter(([key]) => Number.isNaN(Number(key)))
                .map(([key, value]) => (
                  <div className="token-item" key={key}>
                    <strong>radio {key}</strong>
                    <div>{value}px</div>
                  </div>
                ))}
              {Object.entries(fontSizeTokens)
                .slice(0, 4)
                .map(([key, value]) => (
                  <div className="token-item" key={key}>
                    <strong>{key}</strong>
                    <div>{value}px</div>
                  </div>
                ))}
              {Object.keys(yogaFonts).map((key) => (
                <div className="token-item" key={key}>
                  <strong>fuente {key}</strong>
                  <div>{yogaFonts[key as keyof typeof yogaFonts].family}</div>
                </div>
              ))}
            </div>
          </DemoCard>
        </Section>

        <div className="callout mt-md">
          <strong>¿Buscas más?</strong> La{" "}
          <Link href="/guia" className="card-link">
            guía de inicio
          </Link>{" "}
          explica cómo integrar Yoga en App Router, por qué se fija
          styled-components 4.4.1 y qué componentes quedan fuera del catálogo
          por bugs conocidos.
        </div>
      </div>
    </div>
  );
}
