import * as Yoga from "@gympass/yoga";
import type { ComponentType, ReactNode } from "react";

/**
 * Yoga 7 publica typings generados incompletos (por ejemplo, Button no declara
 * children y Box no declara sus props de sistema). Centralizamos aquí el
 * adaptador para mantener el resto de la app con TypeScript estricto.
 */
export type YogaProps = Record<string, unknown> & {
  children?: ReactNode;
};

export type YogaComponent = ComponentType<YogaProps> & {
  [key: string]: YogaComponent;
};

function yogaComponent(component: unknown): YogaComponent {
  return component as YogaComponent;
}

export const Accordion = yogaComponent(Yoga.Accordion);
export const ActionRequirement = yogaComponent(Yoga.ActionRequirement);
export const AutoComplete = yogaComponent(Yoga.AutoComplete);
export const Avatar = yogaComponent(Yoga.Avatar);
export const Banner = yogaComponent(Yoga.Banner);
export const BottomSheet = yogaComponent(Yoga.BottomSheet);
export const Box = yogaComponent(Yoga.Box);
export const Button = yogaComponent(Yoga.Button);
export const Card = yogaComponent(Yoga.Card);
export const Checkbox = yogaComponent(Yoga.Checkbox);
export const Chips = yogaComponent(Yoga.Chips);
export const Col = yogaComponent(Yoga.Col);
export const Container = yogaComponent(Yoga.Container);
export const Datepicker = yogaComponent(Yoga.Datepicker);
export const Dialog = yogaComponent(Yoga.Dialog);
export const Divider = yogaComponent(Yoga.Divider);
export const Drawer = yogaComponent(Yoga.Drawer);
export const Dropdown = yogaComponent(Yoga.Dropdown);
export const EventCard = yogaComponent(Yoga.EventCard);
export const Feedback = yogaComponent(Yoga.Feedback);
export const Header = yogaComponent(Yoga.Header);
export const Heading = yogaComponent(Yoga.Heading);
export const Hide = yogaComponent(Yoga.Hide);
export const Icon = yogaComponent(Yoga.Icon);
export const Input = yogaComponent(Yoga.Input);
export const List = yogaComponent(Yoga.List);
export const Menu = yogaComponent(Yoga.Menu);
export const NavigationMenu = yogaComponent(Yoga.NavigationMenu);
export const PlanCard = yogaComponent(Yoga.PlanCard);
export const Popover = yogaComponent(Yoga.Popover);
export const Progress = yogaComponent(Yoga.Progress);
export const RadioGroup = yogaComponent(Yoga.RadioGroup);
export const Rating = yogaComponent(Yoga.Rating);
export const Row = yogaComponent(Yoga.Row);
export const Skeleton = yogaComponent(Yoga.Skeleton);
export const Slider = yogaComponent(Yoga.Slider);
export const Snackbar = yogaComponent(Yoga.Snackbar);
export const Spinner = yogaComponent(Yoga.Spinner);
export const Stepper = yogaComponent(Yoga.Stepper);
export const Tag = yogaComponent(Yoga.Tag);
export const Text = yogaComponent(Yoga.Text);
export const TextArea = yogaComponent(Yoga.TextArea);
