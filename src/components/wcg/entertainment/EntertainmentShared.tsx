/**
 * Entertainment's editorial primitives now live in the shared division module,
 * because WCG Sports needs the same shapes. These aliases keep the original
 * Entertainment names intact at every call site.
 */
export {
  SectionHeading,
  StatementBlock,
  ProcessLine,
  DisclaimerNote as EntertainmentDisclaimer,
  DivisionCTA as EntertainmentCTA,
} from '../DivisionComponents'
