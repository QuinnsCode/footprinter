import { AnySoupElement, AnyCircuitElement } from 'circuit-json';
import { z } from 'zod';

type NowDefined<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

declare const bga_pin_numbering: z.ZodEnum<{
    rowmajor: "rowmajor";
    columnmajor: "columnmajor";
    ballcoords: "ballcoords";
}>;
type BgaPinNumbering = z.infer<typeof bga_pin_numbering>;

declare const pinrow_pin_numbering: z.ZodEnum<{
    rowmajor: "rowmajor";
    columnmajor: "columnmajor";
}>;
type PinrowPinNumbering = z.infer<typeof pinrow_pin_numbering>;

type StandardSize = {
    imperial: string;
    metric: string;
    p_mm_min: number;
    ph_mm_min: number;
    pw_mm_min: number;
    h_mm_min: number;
    w_mm_min: number;
    courtyard_width_mm?: number;
    courtyard_height_mm?: number;
    rounded_pads?: boolean;
    nonpolarizedSilkscreen?: {
        line_half_length_mm?: number;
        line_y_mm?: number;
        stroke_width_mm?: number;
    };
};
declare const footprintSizes: StandardSize[];

type PassiveFootprintFamily = "res" | "cap" | "diode" | "led";
interface FootprinterStringOptions {
    /** Family to use for bare numeric sizes. Explicit footprint names take precedence. */
    defaultFamily?: PassiveFootprintFamily;
}
/** Qualify bare passive sizes without changing their dimensions or modifiers. */
declare const resolvePassiveFootprintDefinition: (definition: string, { defaultFamily }?: FootprinterStringOptions) => string;

declare const any_footprinter_def: z.ZodUnion<readonly [z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodLiteral<"usba">;
    num_pins: z.ZodDefault<z.ZodLiteral<4>>;
    tht: z.ZodDefault<z.ZodLiteral<true>>;
    smd: z.ZodDefault<z.ZodLiteral<false>>;
    pinstart: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    reverse: z.ZodDefault<z.ZodBoolean>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    centerp: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    id: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    ring: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    shieldspan: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    shieldy: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    shieldid: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    shieldring: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    w: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    h: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bodybottom: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
}, z.core.$strip>, z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodLiteral<"usbcmidmount">;
    num_pins: z.ZodDefault<z.ZodLiteral<16>>;
    pinstart: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    split: z.ZodDefault<z.ZodBoolean>;
    reverse: z.ZodDefault<z.ZodBoolean>;
    noholes: z.ZodDefault<z.ZodBoolean>;
    shelldepth: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>, z.ZodNumber>>;
    shellwall: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>, z.ZodNumber>>;
    cavitydepth: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>, z.ZodNumber>>;
    tonguesetback: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>, z.ZodNumber>>;
    tonguethickness: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>, z.ZodNumber>>;
    rowy: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    ph: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    powerpw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    powerx: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    shellx: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    topy: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bottomy: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    tophw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    tophh: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    topring: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bottomhw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bottomhh: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bottomring: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    holex: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    holey: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    holed: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bodybottom: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
}, z.core.$strip>, z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodLiteral<"usbmicro">;
    num_pins: z.ZodDefault<z.ZodLiteral<5>>;
    frontflange: z.ZodDefault<z.ZodLiteral<true>>;
    noflange: z.ZodDefault<z.ZodLiteral<false>>;
    pinstart: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    reverse: z.ZodDefault<z.ZodBoolean>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    ph: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    rowy: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    rearspan: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    reary: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    rearhw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    rearhh: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    rearring: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    frontspan: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    fronthw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    fronthh: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    frontpw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    frontph: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    tabspan: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    tabpw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    tabph: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    w: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bodytop: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bodybottom: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
}, z.core.$strip>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    pillpads: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    legsoutside: z.ZodDefault<z.ZodBoolean>;
    thermalpadcenteroffsetx: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    thermalpadcenteroffsety: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    cc: z.ZodOptional<z.ZodBoolean>;
    ccw: z.ZodOptional<z.ZodBoolean>;
    startingpin: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
        topside: "topside";
        bottomside: "bottomside";
        toppin: "toppin";
        bottompin: "bottompin";
        leftpin: "leftpin";
        rightpin: "rightpin";
    }>>]>, z.ZodTransform<string[], string | ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[]>>, z.ZodArray<z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
        topside: "topside";
        bottomside: "bottomside";
        toppin: "toppin";
        bottompin: "bottompin";
        leftpin: "leftpin";
        rightpin: "rightpin";
    }>>>>;
    num_pins: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    leftpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    toppins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    rightpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    bottompins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    lrpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    leftrightpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    tbpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    topbottompins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    w: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    h: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    px: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    py: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pl: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    lrpw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    lrpl: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    leftrightpadwidth: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    leftrightpadlength: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    thermalviapitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    thermalviaid: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    thermalviaod: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    fn: z.ZodLiteral<"qfn">;
    rows: z.ZodDefault<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    grid: z.ZodOptional<z.ZodUnion<[z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>]>>;
    thermalpad: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<true>, z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>]>>;
    thermalvias: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<true>, z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>]>>;
    rowgap: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    rowspan: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    staggered: z.ZodDefault<z.ZodBoolean>;
    circularpads: z.ZodDefault<z.ZodBoolean>;
    pinnumbering: z.ZodOptional<z.ZodPreprocess<z.ZodLiteral<"ballcoords">, unknown>>;
    missing: z.ZodDefault<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>>;
}, z.core.$strip>, z.ZodTransform<NowDefined<{
    pl: number;
    pw: number;
    leftpins: number;
    rightpins: number;
    toppins: number;
    bottompins: number;
    pillpads: boolean;
    legsoutside: boolean;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    num_pins: number;
    p: number;
    fn: "qfn";
    rows: 1 | 2;
    staggered: boolean;
    circularpads: boolean;
    missing: (string | number)[];
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    cc?: boolean | undefined;
    ccw?: boolean | undefined;
    startingpin?: ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[] | undefined;
    lrpins?: number | undefined;
    leftrightpins?: number | undefined;
    tbpins?: number | undefined;
    topbottompins?: number | undefined;
    w?: number | undefined;
    h?: number | undefined;
    px?: number | undefined;
    py?: number | undefined;
    lrpw?: number | undefined;
    lrpl?: number | undefined;
    leftrightpadwidth?: number | undefined;
    leftrightpadlength?: number | undefined;
    thermalviapitch?: number | undefined;
    thermalviaid?: number | undefined;
    thermalviaod?: number | undefined;
    grid?: {
        x: number;
        y: number;
    } | {
        x: number;
        y: number;
    } | undefined;
    thermalpad?: true | {
        x: number;
        y: number;
    } | {
        x: number;
        y: number;
    } | undefined;
    thermalvias?: true | {
        x: number;
        y: number;
    } | {
        x: number;
        y: number;
    } | undefined;
    rowgap?: number | undefined;
    rowspan?: number | undefined;
    pinnumbering?: "ballcoords" | undefined;
} | {
    pl: number;
    pw: number;
    leftpins?: number | undefined;
    rightpins?: number | undefined;
    toppins?: number | undefined;
    bottompins?: number | undefined;
    pillpads: boolean;
    legsoutside: boolean;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    num_pins: number;
    p: number;
    fn: "qfn";
    rows: 1 | 2;
    staggered: boolean;
    circularpads: boolean;
    missing: (string | number)[];
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    cc?: boolean | undefined;
    ccw?: boolean | undefined;
    startingpin?: ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[] | undefined;
    lrpins?: number | undefined;
    leftrightpins?: number | undefined;
    tbpins?: number | undefined;
    topbottompins?: number | undefined;
    w?: number | undefined;
    h?: number | undefined;
    px?: number | undefined;
    py?: number | undefined;
    lrpw?: number | undefined;
    lrpl?: number | undefined;
    leftrightpadwidth?: number | undefined;
    leftrightpadlength?: number | undefined;
    thermalviapitch?: number | undefined;
    thermalviaid?: number | undefined;
    thermalviaod?: number | undefined;
    grid?: {
        x: number;
        y: number;
    } | {
        x: number;
        y: number;
    } | undefined;
    thermalpad?: true | {
        x: number;
        y: number;
    } | {
        x: number;
        y: number;
    } | undefined;
    thermalvias?: true | {
        x: number;
        y: number;
    } | {
        x: number;
        y: number;
    } | undefined;
    rowgap?: number | undefined;
    rowspan?: number | undefined;
    pinnumbering?: "ballcoords" | undefined;
}, "w" | "p" | "pw" | "pl" | "h">, {
    pillpads: boolean;
    legsoutside: boolean;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    num_pins: number;
    p: number;
    fn: "qfn";
    rows: 1 | 2;
    staggered: boolean;
    circularpads: boolean;
    missing: (string | number)[];
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    cc?: boolean | undefined;
    ccw?: boolean | undefined;
    startingpin?: ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[] | undefined;
    leftpins?: number | undefined;
    toppins?: number | undefined;
    rightpins?: number | undefined;
    bottompins?: number | undefined;
    lrpins?: number | undefined;
    leftrightpins?: number | undefined;
    tbpins?: number | undefined;
    topbottompins?: number | undefined;
    w?: number | undefined;
    h?: number | undefined;
    px?: number | undefined;
    py?: number | undefined;
    pw?: number | undefined;
    pl?: number | undefined;
    lrpw?: number | undefined;
    lrpl?: number | undefined;
    leftrightpadwidth?: number | undefined;
    leftrightpadlength?: number | undefined;
    thermalviapitch?: number | undefined;
    thermalviaid?: number | undefined;
    thermalviaod?: number | undefined;
    grid?: {
        x: number;
        y: number;
    } | {
        x: number;
        y: number;
    } | undefined;
    thermalpad?: true | {
        x: number;
        y: number;
    } | {
        x: number;
        y: number;
    } | undefined;
    thermalvias?: true | {
        x: number;
        y: number;
    } | {
        x: number;
        y: number;
    } | undefined;
    rowgap?: number | undefined;
    rowspan?: number | undefined;
    pinnumbering?: "ballcoords" | undefined;
}>>, z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodString;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    id: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    od: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
}, z.core.$strip>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodString;
    num_pins: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    grid: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    w: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    h: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    ball: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pad: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    circularpads: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    tlorigin: z.ZodOptional<z.ZodBoolean>;
    blorigin: z.ZodOptional<z.ZodBoolean>;
    trorigin: z.ZodOptional<z.ZodBoolean>;
    brorigin: z.ZodOptional<z.ZodBoolean>;
    pinnumbering: z.ZodOptional<z.ZodPreprocess<z.ZodEnum<{
        rowmajor: "rowmajor";
        columnmajor: "columnmajor";
        ballcoords: "ballcoords";
    }>, unknown>>;
    missing: z.ZodDefault<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>>;
}, z.core.$strip>, z.ZodTransform<NowDefined<{
    origin: "tl" | "bl" | "tr" | "br";
    rowLabels: string[];
    fn: string;
    num_pins: number;
    p: number;
    circularpads: boolean;
    missing: (string | number)[];
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    grid?: {
        x: number;
        y: number;
    } | undefined;
    w?: number | undefined;
    h?: number | undefined;
    ball?: number | undefined;
    pad?: number | undefined;
    tlorigin?: boolean | undefined;
    blorigin?: boolean | undefined;
    trorigin?: boolean | undefined;
    brorigin?: boolean | undefined;
    pinnumbering?: "rowmajor" | "columnmajor" | "ballcoords" | undefined;
}, "w" | "h" | "grid">, {
    fn: string;
    num_pins: number;
    p: number;
    circularpads: boolean;
    missing: (string | number)[];
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    grid?: {
        x: number;
        y: number;
    } | undefined;
    w?: number | undefined;
    h?: number | undefined;
    ball?: number | undefined;
    pad?: number | undefined;
    tlorigin?: boolean | undefined;
    blorigin?: boolean | undefined;
    trorigin?: boolean | undefined;
    brorigin?: boolean | undefined;
    pinnumbering?: "rowmajor" | "columnmajor" | "ballcoords" | undefined;
}>>, z.ZodIntersection<z.ZodIntersection<z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    silkscreen_stroke_width: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    thermalpadcenteroffsetx: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    thermalpadcenteroffsety: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    fn: z.ZodString;
    num_pins: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    w: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pl: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    legsoutside: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    pillpads: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    thermalpad: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>, z.ZodTransform<NowDefined<{
    silkscreen_stroke_width: number;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    w: number;
    p: number;
    pw: number;
    pl: number;
    legsoutside: boolean;
    pillpads: boolean;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    thermalpad?: {
        x: number;
        y: number;
    } | undefined;
}, "w" | "p" | "pw" | "pl" | "pillpads" | "silkscreen_stroke_width">, {
    silkscreen_stroke_width: number;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    w: number;
    p: number;
    pw: number;
    pl: number;
    legsoutside: boolean;
    pillpads: boolean;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    thermalpad?: {
        x: number;
        y: number;
    } | undefined;
}>>, z.ZodObject<{
    thermalvias: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<true>, z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>]>>;
    thermalviapitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    thermalviaid: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    thermalviaod: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
}, z.core.$strip>>, z.ZodObject<{
    bodywidth: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bodylength: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bodythickness: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    standoff: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    terminalinset: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    terminallength: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    terminalwidth: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    terminalpitch: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    terminalthickness: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1terminalchamfer: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1markwidth: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
}, z.core.$strip>>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    do219ad: z.ZodOptional<z.ZodLiteral<true>>;
    fn: z.ZodLiteral<"do219ad">;
    string: z.ZodOptional<z.ZodString>;
    origin: z.ZodOptional<z.ZodString>;
    num_pins: z.ZodDefault<z.ZodLiteral<2>>;
    p: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    ph: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    cyw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    cyh: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bodylength: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bodywidth: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bodyheight: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    leadspan: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    cathodelength: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    cathodewidth: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    anodelength: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    anodewidth: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    terminalthickness: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    standoff: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    taperinset: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    markingwidth: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    cathodepin: z.ZodDefault<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodDefault<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
}, z.core.$strict>, z.ZodTransform<Omit<{
    fn: "do219ad";
    num_pins: 2;
    p: number;
    pw: number;
    ph: number;
    bodylength: number;
    bodywidth: number;
    bodyheight: number;
    leadspan: number;
    cathodelength: number;
    cathodewidth: number;
    anodelength: number;
    anodewidth: number;
    terminalthickness: number;
    standoff: number;
    taperinset: number;
    markingwidth: number;
    cathodepin: 1 | 2;
    anodepin: 1 | 2;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    do219ad?: true | undefined;
    string?: string | undefined;
    origin?: string | undefined;
    cyw?: number | undefined;
    cyh?: number | undefined;
}, "string" | "do219ad">, {
    fn: "do219ad";
    num_pins: 2;
    p: number;
    pw: number;
    ph: number;
    bodylength: number;
    bodywidth: number;
    bodyheight: number;
    leadspan: number;
    cathodelength: number;
    cathodewidth: number;
    anodelength: number;
    anodewidth: number;
    terminalthickness: number;
    standoff: number;
    taperinset: number;
    markingwidth: number;
    cathodepin: 1 | 2;
    anodepin: 1 | 2;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    do219ad?: true | undefined;
    string?: string | undefined;
    origin?: string | undefined;
    cyw?: number | undefined;
    cyh?: number | undefined;
}>>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodString;
    num_pins: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    wide: z.ZodOptional<z.ZodBoolean>;
    narrow: z.ZodOptional<z.ZodBoolean>;
    w: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    id: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    od: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    nosquareplating: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, z.core.$strip>, z.ZodTransform<NowDefined<{
    fn: string;
    num_pins: number;
    p: number;
    nosquareplating: boolean;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    wide?: boolean | undefined;
    narrow?: boolean | undefined;
    w?: number | undefined;
    id?: number | undefined;
    od?: number | undefined;
}, "w" | "p" | "id" | "od">, {
    fn: string;
    num_pins: number;
    p: number;
    nosquareplating: boolean;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    wide?: boolean | undefined;
    narrow?: boolean | undefined;
    w?: number | undefined;
    id?: number | undefined;
    od?: number | undefined;
}>>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    pillpads: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    legsoutside: z.ZodDefault<z.ZodBoolean>;
    thermalpadcenteroffsetx: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    thermalpadcenteroffsety: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    fn: z.ZodString;
    cc: z.ZodOptional<z.ZodBoolean>;
    ccw: z.ZodOptional<z.ZodBoolean>;
    startingpin: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
        topside: "topside";
        bottomside: "bottomside";
        toppin: "toppin";
        bottompin: "bottompin";
        leftpin: "leftpin";
        rightpin: "rightpin";
    }>>]>, z.ZodTransform<string[], string | ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[]>>, z.ZodArray<z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
        topside: "topside";
        bottomside: "bottomside";
        toppin: "toppin";
        bottompin: "bottompin";
        leftpin: "leftpin";
        rightpin: "rightpin";
    }>>>>;
    num_pins: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    leftpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    toppins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    rightpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    bottompins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    lrpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    leftrightpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    tbpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    topbottompins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    w: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    h: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    px: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    py: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pl: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    lrpw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    lrpl: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    leftrightpadwidth: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    leftrightpadlength: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    thermalpad: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<true>, z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>]>>;
}, z.core.$strip>, z.ZodTransform<NowDefined<{
    pillpads: boolean;
    legsoutside: boolean;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    p: number;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    cc?: boolean | undefined;
    ccw?: boolean | undefined;
    startingpin?: ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[] | undefined;
    leftpins?: number | undefined;
    toppins?: number | undefined;
    rightpins?: number | undefined;
    bottompins?: number | undefined;
    lrpins?: number | undefined;
    leftrightpins?: number | undefined;
    tbpins?: number | undefined;
    topbottompins?: number | undefined;
    w?: number | undefined;
    h?: number | undefined;
    px?: number | undefined;
    py?: number | undefined;
    pw?: number | undefined;
    pl?: number | undefined;
    lrpw?: number | undefined;
    lrpl?: number | undefined;
    leftrightpadwidth?: number | undefined;
    leftrightpadlength?: number | undefined;
    thermalpad?: true | {
        x: number;
        y: number;
    } | undefined;
}, "w" | "p" | "pw" | "pl" | "h">, {
    pillpads: boolean;
    legsoutside: boolean;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    p: number;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    cc?: boolean | undefined;
    ccw?: boolean | undefined;
    startingpin?: ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[] | undefined;
    leftpins?: number | undefined;
    toppins?: number | undefined;
    rightpins?: number | undefined;
    bottompins?: number | undefined;
    lrpins?: number | undefined;
    leftrightpins?: number | undefined;
    tbpins?: number | undefined;
    topbottompins?: number | undefined;
    w?: number | undefined;
    h?: number | undefined;
    px?: number | undefined;
    py?: number | undefined;
    pw?: number | undefined;
    pl?: number | undefined;
    lrpw?: number | undefined;
    lrpl?: number | undefined;
    leftrightpadwidth?: number | undefined;
    leftrightpadlength?: number | undefined;
    thermalpad?: true | {
        x: number;
        y: number;
    } | undefined;
}>>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    silkscreen_stroke_width: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    thermalpadcenteroffsetx: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    thermalpadcenteroffsety: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    fn: z.ZodString;
    num_pins: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    w: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pl: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    legsoutside: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    pillpads: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    thermalpad: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>, z.ZodTransform<NowDefined<{
    silkscreen_stroke_width: number;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    w: number;
    p: number;
    pw: number;
    pl: number;
    legsoutside: boolean;
    pillpads: boolean;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    thermalpad?: {
        x: number;
        y: number;
    } | undefined;
}, "w" | "p" | "pw" | "pl" | "pillpads" | "silkscreen_stroke_width">, {
    silkscreen_stroke_width: number;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    w: number;
    p: number;
    pw: number;
    pl: number;
    legsoutside: boolean;
    pillpads: boolean;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    thermalpad?: {
        x: number;
        y: number;
    } | undefined;
}>>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    silkscreen_stroke_width: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    thermalpadcenteroffsetx: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    thermalpadcenteroffsety: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    fn: z.ZodString;
    num_pins: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    w: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pl: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    legsoutside: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    pillpads: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    thermalpad: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>, z.ZodTransform<NowDefined<{
    silkscreen_stroke_width: number;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    w: number;
    p: number;
    pw: number;
    pl: number;
    legsoutside: boolean;
    pillpads: boolean;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    thermalpad?: {
        x: number;
        y: number;
    } | undefined;
}, "w" | "p" | "pw" | "pl" | "pillpads" | "silkscreen_stroke_width">, {
    silkscreen_stroke_width: number;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    w: number;
    p: number;
    pw: number;
    pl: number;
    legsoutside: boolean;
    pillpads: boolean;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    thermalpad?: {
        x: number;
        y: number;
    } | undefined;
}>>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodString;
    num_pins: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    rows: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    cols: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pinnumbering: z.ZodOptional<z.ZodPreprocess<z.ZodEnum<{
        rowmajor: "rowmajor";
        columnmajor: "columnmajor";
    }>, unknown>>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    py: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    id: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    od: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    missing: z.ZodPrefault<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>>;
    male: z.ZodOptional<z.ZodBoolean>;
    female: z.ZodOptional<z.ZodBoolean>;
    smd: z.ZodOptional<z.ZodBoolean>;
    surfacemount: z.ZodOptional<z.ZodBoolean>;
    rightangle: z.ZodOptional<z.ZodBoolean>;
    pw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pl: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    cyw: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>, z.ZodNumber>>;
    cyh: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>, z.ZodNumber>>;
    pinlabeltextalignleft: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    pinlabeltextaligncenter: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    pinlabeltextalignright: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    pinlabelverticallyinverted: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    pinlabelorthogonal: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    nosquareplating: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    nopinlabels: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    doublesidedpinlabel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    bottomsidepinlabel: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    silkscreenborder: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    silkscreenlabel: z.ZodOptional<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>;
}, z.core.$strip>, z.ZodTransform<{
    pinlabelAnchorSide: "top" | "bottom" | "left" | "right";
    male: boolean;
    female: boolean;
    smd: boolean;
    rightangle: boolean;
    fn: string;
    num_pins: number;
    rows: number;
    p: number;
    id: number;
    od: number;
    missing: (string | number)[];
    pw: number;
    pl: number;
    pinlabeltextalignleft: boolean;
    pinlabeltextaligncenter: boolean;
    pinlabeltextalignright: boolean;
    pinlabelverticallyinverted: boolean;
    pinlabelorthogonal: boolean;
    nosquareplating: boolean;
    nopinlabels: boolean;
    doublesidedpinlabel: boolean;
    bottomsidepinlabel: boolean;
    silkscreenborder: boolean;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    cols?: number | undefined;
    pinnumbering?: "rowmajor" | "columnmajor" | undefined;
    py?: number | undefined;
    surfacemount?: boolean | undefined;
    cyw?: number | undefined;
    cyh?: number | undefined;
    silkscreenlabel?: string | undefined;
}, {
    fn: string;
    num_pins: number;
    rows: number;
    p: number;
    id: number;
    od: number;
    missing: (string | number)[];
    pw: number;
    pl: number;
    pinlabeltextalignleft: boolean;
    pinlabeltextaligncenter: boolean;
    pinlabeltextalignright: boolean;
    pinlabelverticallyinverted: boolean;
    pinlabelorthogonal: boolean;
    nosquareplating: boolean;
    nopinlabels: boolean;
    doublesidedpinlabel: boolean;
    bottomsidepinlabel: boolean;
    silkscreenborder: boolean;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    cols?: number | undefined;
    pinnumbering?: "rowmajor" | "columnmajor" | undefined;
    py?: number | undefined;
    male?: boolean | undefined;
    female?: boolean | undefined;
    smd?: boolean | undefined;
    surfacemount?: boolean | undefined;
    rightangle?: boolean | undefined;
    cyw?: number | undefined;
    cyh?: number | undefined;
    silkscreenlabel?: string | undefined;
}>>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    pillpads: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    legsoutside: z.ZodDefault<z.ZodBoolean>;
    thermalpadcenteroffsetx: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    thermalpadcenteroffsety: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    fn: z.ZodString;
    cc: z.ZodOptional<z.ZodBoolean>;
    ccw: z.ZodOptional<z.ZodBoolean>;
    startingpin: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
        topside: "topside";
        bottomside: "bottomside";
        toppin: "toppin";
        bottompin: "bottompin";
        leftpin: "leftpin";
        rightpin: "rightpin";
    }>>]>, z.ZodTransform<string[], string | ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[]>>, z.ZodArray<z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
        topside: "topside";
        bottomside: "bottomside";
        toppin: "toppin";
        bottompin: "bottompin";
        leftpin: "leftpin";
        rightpin: "rightpin";
    }>>>>;
    num_pins: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    leftpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    toppins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    rightpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    bottompins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    lrpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    leftrightpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    tbpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    topbottompins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    w: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    h: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    px: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    py: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pl: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    lrpw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    lrpl: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    leftrightpadwidth: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    leftrightpadlength: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    thermalpad: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<true>, z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>]>>;
}, z.core.$strip>, z.ZodTransform<NowDefined<{
    pillpads: boolean;
    legsoutside: boolean;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    p: number;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    cc?: boolean | undefined;
    ccw?: boolean | undefined;
    startingpin?: ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[] | undefined;
    leftpins?: number | undefined;
    toppins?: number | undefined;
    rightpins?: number | undefined;
    bottompins?: number | undefined;
    lrpins?: number | undefined;
    leftrightpins?: number | undefined;
    tbpins?: number | undefined;
    topbottompins?: number | undefined;
    w?: number | undefined;
    h?: number | undefined;
    px?: number | undefined;
    py?: number | undefined;
    pw?: number | undefined;
    pl?: number | undefined;
    lrpw?: number | undefined;
    lrpl?: number | undefined;
    leftrightpadwidth?: number | undefined;
    leftrightpadlength?: number | undefined;
    thermalpad?: true | {
        x: number;
        y: number;
    } | undefined;
}, "w" | "p" | "pw" | "pl" | "h">, {
    pillpads: boolean;
    legsoutside: boolean;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    p: number;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    cc?: boolean | undefined;
    ccw?: boolean | undefined;
    startingpin?: ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[] | undefined;
    leftpins?: number | undefined;
    toppins?: number | undefined;
    rightpins?: number | undefined;
    bottompins?: number | undefined;
    lrpins?: number | undefined;
    leftrightpins?: number | undefined;
    tbpins?: number | undefined;
    topbottompins?: number | undefined;
    w?: number | undefined;
    h?: number | undefined;
    px?: number | undefined;
    py?: number | undefined;
    pw?: number | undefined;
    pl?: number | undefined;
    lrpw?: number | undefined;
    lrpl?: number | undefined;
    leftrightpadwidth?: number | undefined;
    leftrightpadlength?: number | undefined;
    thermalpad?: true | {
        x: number;
        y: number;
    } | undefined;
}>>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    pillpads: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    legsoutside: z.ZodDefault<z.ZodBoolean>;
    thermalpadcenteroffsetx: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    thermalpadcenteroffsety: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    fn: z.ZodString;
    cc: z.ZodOptional<z.ZodBoolean>;
    ccw: z.ZodOptional<z.ZodBoolean>;
    startingpin: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
        topside: "topside";
        bottomside: "bottomside";
        toppin: "toppin";
        bottompin: "bottompin";
        leftpin: "leftpin";
        rightpin: "rightpin";
    }>>]>, z.ZodTransform<string[], string | ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[]>>, z.ZodArray<z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
        topside: "topside";
        bottomside: "bottomside";
        toppin: "toppin";
        bottompin: "bottompin";
        leftpin: "leftpin";
        rightpin: "rightpin";
    }>>>>;
    num_pins: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    leftpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    toppins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    rightpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    bottompins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    lrpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    leftrightpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    tbpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    topbottompins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    w: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    h: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    px: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    py: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pl: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    lrpw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    lrpl: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    leftrightpadwidth: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    leftrightpadlength: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    thermalpad: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<true>, z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>]>>;
}, z.core.$strip>, z.ZodTransform<NowDefined<{
    pillpads: boolean;
    legsoutside: boolean;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    p: number;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    cc?: boolean | undefined;
    ccw?: boolean | undefined;
    startingpin?: ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[] | undefined;
    leftpins?: number | undefined;
    toppins?: number | undefined;
    rightpins?: number | undefined;
    bottompins?: number | undefined;
    lrpins?: number | undefined;
    leftrightpins?: number | undefined;
    tbpins?: number | undefined;
    topbottompins?: number | undefined;
    w?: number | undefined;
    h?: number | undefined;
    px?: number | undefined;
    py?: number | undefined;
    pw?: number | undefined;
    pl?: number | undefined;
    lrpw?: number | undefined;
    lrpl?: number | undefined;
    leftrightpadwidth?: number | undefined;
    leftrightpadlength?: number | undefined;
    thermalpad?: true | {
        x: number;
        y: number;
    } | undefined;
}, "w" | "p" | "pw" | "pl" | "h">, {
    pillpads: boolean;
    legsoutside: boolean;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    p: number;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    cc?: boolean | undefined;
    ccw?: boolean | undefined;
    startingpin?: ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[] | undefined;
    leftpins?: number | undefined;
    toppins?: number | undefined;
    rightpins?: number | undefined;
    bottompins?: number | undefined;
    lrpins?: number | undefined;
    leftrightpins?: number | undefined;
    tbpins?: number | undefined;
    topbottompins?: number | undefined;
    w?: number | undefined;
    h?: number | undefined;
    px?: number | undefined;
    py?: number | undefined;
    pw?: number | undefined;
    pl?: number | undefined;
    lrpw?: number | undefined;
    lrpl?: number | undefined;
    leftrightpadwidth?: number | undefined;
    leftrightpadlength?: number | undefined;
    thermalpad?: true | {
        x: number;
        y: number;
    } | undefined;
}>>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    pillpads: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    legsoutside: z.ZodDefault<z.ZodBoolean>;
    thermalpadcenteroffsetx: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    thermalpadcenteroffsety: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    fn: z.ZodString;
    cc: z.ZodOptional<z.ZodBoolean>;
    ccw: z.ZodOptional<z.ZodBoolean>;
    startingpin: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
        topside: "topside";
        bottomside: "bottomside";
        toppin: "toppin";
        bottompin: "bottompin";
        leftpin: "leftpin";
        rightpin: "rightpin";
    }>>]>, z.ZodTransform<string[], string | ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[]>>, z.ZodArray<z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
        topside: "topside";
        bottomside: "bottomside";
        toppin: "toppin";
        bottompin: "bottompin";
        leftpin: "leftpin";
        rightpin: "rightpin";
    }>>>>;
    num_pins: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    leftpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    toppins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    rightpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    bottompins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    lrpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    leftrightpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    tbpins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    topbottompins: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    w: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    h: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    px: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    py: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pl: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    lrpw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    lrpl: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    leftrightpadwidth: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    leftrightpadlength: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    thermalpad: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<true>, z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>]>>;
}, z.core.$strip>, z.ZodTransform<NowDefined<{
    pillpads: boolean;
    legsoutside: boolean;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    p: number;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    cc?: boolean | undefined;
    ccw?: boolean | undefined;
    startingpin?: ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[] | undefined;
    leftpins?: number | undefined;
    toppins?: number | undefined;
    rightpins?: number | undefined;
    bottompins?: number | undefined;
    lrpins?: number | undefined;
    leftrightpins?: number | undefined;
    tbpins?: number | undefined;
    topbottompins?: number | undefined;
    w?: number | undefined;
    h?: number | undefined;
    px?: number | undefined;
    py?: number | undefined;
    pw?: number | undefined;
    pl?: number | undefined;
    lrpw?: number | undefined;
    lrpl?: number | undefined;
    leftrightpadwidth?: number | undefined;
    leftrightpadlength?: number | undefined;
    thermalpad?: true | {
        x: number;
        y: number;
    } | undefined;
}, "w" | "p" | "pw" | "pl" | "h">, {
    pillpads: boolean;
    legsoutside: boolean;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    p: number;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    cc?: boolean | undefined;
    ccw?: boolean | undefined;
    startingpin?: ("leftside" | "rightside" | "topside" | "bottomside" | "toppin" | "bottompin" | "leftpin" | "rightpin")[] | undefined;
    leftpins?: number | undefined;
    toppins?: number | undefined;
    rightpins?: number | undefined;
    bottompins?: number | undefined;
    lrpins?: number | undefined;
    leftrightpins?: number | undefined;
    tbpins?: number | undefined;
    topbottompins?: number | undefined;
    w?: number | undefined;
    h?: number | undefined;
    px?: number | undefined;
    py?: number | undefined;
    pw?: number | undefined;
    pl?: number | undefined;
    lrpw?: number | undefined;
    lrpl?: number | undefined;
    leftrightpadwidth?: number | undefined;
    leftrightpadlength?: number | undefined;
    thermalpad?: true | {
        x: number;
        y: number;
    } | undefined;
}>>, z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodString;
    num_pins: z.ZodDefault<z.ZodLiteral<2>>;
    w: z.ZodDefault<z.ZodString>;
    h: z.ZodDefault<z.ZodString>;
    pl: z.ZodDefault<z.ZodString>;
    pw: z.ZodDefault<z.ZodString>;
    p: z.ZodDefault<z.ZodString>;
}, z.core.$strip>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    sod323he: z.ZodOptional<z.ZodLiteral<true>>;
    fn: z.ZodLiteral<"sod323he">;
    string: z.ZodOptional<z.ZodString>;
    origin: z.ZodOptional<z.ZodString>;
    num_pins: z.ZodDefault<z.ZodLiteral<2>>;
    p: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    ph: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    cyw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    cyh: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bodylength: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bodywidth: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bodyheight: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    leadspan: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    cathodelength: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    cathodewidth: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    anodelength: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    anodewidth: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    terminalthickness: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    standoff: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    taperinset: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    markingwidth: z.ZodDefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    cathodepin: z.ZodDefault<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodDefault<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
}, z.core.$strict>, z.ZodTransform<Omit<{
    fn: "sod323he";
    num_pins: 2;
    p: number;
    pw: number;
    ph: number;
    bodylength: number;
    bodywidth: number;
    bodyheight: number;
    leadspan: number;
    cathodelength: number;
    cathodewidth: number;
    anodelength: number;
    anodewidth: number;
    terminalthickness: number;
    standoff: number;
    taperinset: number;
    markingwidth: number;
    cathodepin: 1 | 2;
    anodepin: 1 | 2;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    sod323he?: true | undefined;
    string?: string | undefined;
    origin?: string | undefined;
    cyw?: number | undefined;
    cyh?: number | undefined;
}, "string" | "sod323he">, {
    fn: "sod323he";
    num_pins: 2;
    p: number;
    pw: number;
    ph: number;
    bodylength: number;
    bodywidth: number;
    bodyheight: number;
    leadspan: number;
    cathodelength: number;
    cathodewidth: number;
    anodelength: number;
    anodewidth: number;
    terminalthickness: number;
    standoff: number;
    taperinset: number;
    markingwidth: number;
    cathodepin: 1 | 2;
    anodepin: 1 | 2;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    sod323he?: true | undefined;
    string?: string | undefined;
    origin?: string | undefined;
    cyw?: number | undefined;
    cyh?: number | undefined;
}>>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    silkscreen_stroke_width: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    thermalpadcenteroffsetx: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    thermalpadcenteroffsety: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    fn: z.ZodString;
    num_pins: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    w: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pl: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    legsoutside: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    pillpads: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    thermalpad: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>, z.ZodTransform<NowDefined<{
    silkscreen_stroke_width: number;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    w: number;
    p: number;
    pw: number;
    pl: number;
    legsoutside: boolean;
    pillpads: boolean;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    thermalpad?: {
        x: number;
        y: number;
    } | undefined;
}, "w" | "p" | "pw" | "pl" | "pillpads" | "silkscreen_stroke_width">, {
    silkscreen_stroke_width: number;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    w: number;
    p: number;
    pw: number;
    pl: number;
    legsoutside: boolean;
    pillpads: boolean;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    thermalpad?: {
        x: number;
        y: number;
    } | undefined;
}>>, z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodString;
    num_pins: z.ZodDefault<z.ZodNumber>;
    w: z.ZodDefault<z.ZodString>;
    h: z.ZodDefault<z.ZodString>;
    pl: z.ZodDefault<z.ZodString>;
    pw: z.ZodDefault<z.ZodString>;
    p: z.ZodDefault<z.ZodString>;
    string: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodString;
    num_pins: z.ZodDefault<z.ZodLiteral<6>>;
    w: z.ZodDefault<z.ZodString>;
    h: z.ZodDefault<z.ZodString>;
    p: z.ZodDefault<z.ZodString>;
    pl: z.ZodDefault<z.ZodString>;
    pw: z.ZodDefault<z.ZodString>;
    string: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodString;
    num_pins: z.ZodDefault<z.ZodLiteral<6>>;
    w: z.ZodDefault<z.ZodString>;
    h: z.ZodDefault<z.ZodString>;
    p: z.ZodDefault<z.ZodString>;
    pl: z.ZodDefault<z.ZodString>;
    pw: z.ZodDefault<z.ZodString>;
    string: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodString;
    num_pins: z.ZodDefault<z.ZodLiteral<6>>;
    w: z.ZodDefault<z.ZodString>;
    h: z.ZodDefault<z.ZodString>;
    p: z.ZodDefault<z.ZodString>;
    pl: z.ZodDefault<z.ZodString>;
    pw: z.ZodDefault<z.ZodString>;
    string: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodString;
    num_pins: z.ZodDefault<z.ZodLiteral<3>>;
    w: z.ZodDefault<z.ZodString>;
    h: z.ZodDefault<z.ZodString>;
    pw: z.ZodDefault<z.ZodString>;
    pl: z.ZodDefault<z.ZodString>;
    p: z.ZodDefault<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodLiteral<"smdpinheader">;
    num_pins: z.ZodDefault<z.ZodNumber>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    py: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    ph: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bh: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    male: z.ZodDefault<z.ZodLiteral<true>>;
    female: z.ZodDefault<z.ZodLiteral<false>>;
    smd: z.ZodDefault<z.ZodLiteral<true>>;
}, z.core.$strip>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    silkscreen_stroke_width: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    thermalpadcenteroffsetx: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    thermalpadcenteroffsety: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    fn: z.ZodString;
    bodywidth: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bodyheight: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    bodythickness: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    num_pins: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    w: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pl: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    legsoutside: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    thermalpad: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>, z.ZodTransform<{
    bodywidth?: number;
    bodyheight?: number;
    bodythickness?: number;
    w: number;
    p: number;
    pw: number;
    pl: number;
    num_pins: number;
    legsoutside: boolean;
    thermalpad?: {
        x: number;
        y: number;
    };
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    silkscreen_stroke_width?: number;
    fn: string;
}, {
    silkscreen_stroke_width: number;
    thermalpadcenteroffsetx: number;
    thermalpadcenteroffsety: number;
    fn: string;
    num_pins: number;
    w: number;
    p: number;
    legsoutside: boolean;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    bodywidth?: number | undefined;
    bodyheight?: number | undefined;
    bodythickness?: number | undefined;
    pw?: number | undefined;
    pl?: number | undefined;
    thermalpad?: {
        x: number;
        y: number;
    } | undefined;
}>>, z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    silkscreen_stroke_width: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    thermalpadcenteroffsetx: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    thermalpadcenteroffsety: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>>;
    fn: z.ZodString;
    num_pins: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    w: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    p: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pl: z.ZodPrefault<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    legsoutside: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    thermalpad: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<{
        x: number;
        y: number;
    }, string>>, z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>, z.ZodObject<{
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodOptional<z.ZodString>;
    string: z.ZodOptional<z.ZodString>;
    tht: z.ZodBoolean;
    p: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    ph: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    metric: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    imperial: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    w: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    h: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    cyw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    cyh: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    polarized: z.ZodOptional<z.ZodBoolean>;
    textbottom: z.ZodOptional<z.ZodBoolean>;
    roundedPads: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    w: z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>;
    h: z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>;
}, z.core.$strip>, z.ZodPipe<z.ZodObject<{
    nonpolarized: z.ZodOptional<z.ZodBoolean>;
    norefdes: z.ZodOptional<z.ZodBoolean>;
    invert: z.ZodOptional<z.ZodBoolean>;
    faceup: z.ZodOptional<z.ZodBoolean>;
    nosilkscreen: z.ZodOptional<z.ZodBoolean>;
    rounded: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pin1location: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
        leftside: "leftside";
        rightside: "rightside";
    }>, z.ZodEnum<{
        top: "top";
        bottom: "bottom";
    }>], null>, z.ZodTuple<[z.ZodEnum<{
        topside: "topside";
        bottomside: "bottomside";
    }>, z.ZodEnum<{
        left: "left";
        right: "right";
    }>], null>]>>>;
    cathodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    anodepin: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>>;
    fn: z.ZodString;
    circle: z.ZodOptional<z.ZodBoolean>;
    rect: z.ZodOptional<z.ZodBoolean>;
    square: z.ZodOptional<z.ZodBoolean>;
    pill: z.ZodOptional<z.ZodBoolean>;
    d: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pd: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    diameter: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    r: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pr: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    radius: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    w: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    pw: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    width: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    h: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    ph: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    height: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    s: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    size: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodNumber]>, z.ZodTransform<number, string | number>>>;
    string: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodTransform<{
    fn: string;
    shape: "circle" | "pill" | "rect" | "square";
    radius: number | undefined;
    width: number | undefined;
    height: number | undefined;
}, {
    fn: string;
    nonpolarized?: boolean | undefined;
    norefdes?: boolean | undefined;
    invert?: boolean | undefined;
    faceup?: boolean | undefined;
    nosilkscreen?: boolean | undefined;
    rounded?: number | undefined;
    pin1location?: ["leftside" | "rightside", "top" | "bottom"] | ["topside" | "bottomside", "left" | "right"] | undefined;
    cathodepin?: 1 | 2 | undefined;
    anodepin?: 1 | 2 | undefined;
    circle?: boolean | undefined;
    rect?: boolean | undefined;
    square?: boolean | undefined;
    pill?: boolean | undefined;
    d?: number | undefined;
    pd?: number | undefined;
    diameter?: number | undefined;
    r?: number | undefined;
    pr?: number | undefined;
    radius?: number | undefined;
    w?: number | undefined;
    pw?: number | undefined;
    width?: number | undefined;
    h?: number | undefined;
    ph?: number | undefined;
    height?: number | undefined;
    s?: number | undefined;
    size?: number | undefined;
    string?: string | undefined;
}>>]>;
type AnyFootprinterDefinitionOutput = z.infer<typeof any_footprinter_def>;

declare const pin1_location: z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodAny>]>, z.ZodTransform<any[], string | any[]>>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodNumber]>>>, z.ZodUnion<readonly [z.ZodTuple<[z.ZodEnum<{
    leftside: "leftside";
    rightside: "rightside";
}>, z.ZodEnum<{
    top: "top";
    bottom: "bottom";
}>], null>, z.ZodTuple<[z.ZodEnum<{
    topside: "topside";
    bottomside: "bottomside";
}>, z.ZodEnum<{
    left: "left";
    right: "right";
}>], null>]>>;
type Pin1Location = z.infer<typeof pin1_location>;

type BaseOptionKey = "nonpolarized" | "anodepin" | "cathodepin" | "origin" | "norefdes" | "invert" | "faceup" | "nosilkscreen" | "rounded" | "pin1location";
type FootprinterParamsBuilder<K extends string, PinNumbering extends string = BgaPinNumbering> = {
    [P in K | BaseOptionKey | "params" | "soup" | "circuitJson"]: P extends "params" | "soup" | "circuitJson" ? Footprinter[P] : P extends "pin1location" ? (...location: Pin1Location) => FootprinterParamsBuilder<K, PinNumbering> : P extends "rounded" ? (radius: number | string) => FootprinterParamsBuilder<K, PinNumbering> : P extends "pinnumbering" ? (convention: PinNumbering) => FootprinterParamsBuilder<K, PinNumbering> : (v?: number | string | boolean) => FootprinterParamsBuilder<K, PinNumbering>;
};
type CommonPassiveOptionKey = "metric" | "imperial" | "tht" | "p" | "pw" | "ph" | "w" | "h" | "nonpolarized" | "textbottom";
type Footprinter = {
    dip: (num_pins?: number) => FootprinterParamsBuilder<"w" | "p" | "id" | "od" | "wide" | "narrow">;
    dpak: (num_pins?: number) => FootprinterParamsBuilder<"p" | "pw" | "pl" | "tabw" | "tabh" | "span" | "w" | "h">;
    d2pak: (num_pins?: number) => FootprinterParamsBuilder<"p" | "pw" | "pl" | "tabw" | "tabh" | "span" | "w" | "h">;
    to252: (num_pins?: number) => FootprinterParamsBuilder<"p" | "pw" | "pl" | "tabw" | "tabh" | "span" | "w" | "h">;
    to263: (num_pins?: number) => FootprinterParamsBuilder<"p" | "pw" | "pl" | "tabw" | "tabh" | "span" | "w" | "h">;
    cap: () => FootprinterParamsBuilder<CommonPassiveOptionKey | "polarized" | "positivepin" | "negativepin">;
    crystal: (num_pins?: number) => FootprinterParamsBuilder<"px" | "py" | "pw" | "ph">;
    res: () => FootprinterParamsBuilder<CommonPassiveOptionKey>;
    diode: () => FootprinterParamsBuilder<CommonPassiveOptionKey>;
    led: () => FootprinterParamsBuilder<CommonPassiveOptionKey>;
    led2835: () => FootprinterParamsBuilder<"p1w" | "p2w" | "ph" | "p1x" | "p2x" | "w" | "h">;
    led5050: () => FootprinterParamsBuilder<"p" | "rowspan" | "pl" | "pw" | "w" | "h">;
    lr: (num_pins?: number) => FootprinterParamsBuilder<"w" | "l" | "pl" | "pr">;
    qfp: (num_pins?: number) => FootprinterParamsBuilder<"w" | "p" | "id" | "od" | "wide" | "narrow" | "pillpads">;
    quad: (num_pins?: number) => FootprinterParamsBuilder<"w" | "l" | "square" | "pl" | "pr" | "pb" | "pt" | "p" | "pw" | "ph" | "pillpads">;
    bga: (num_pins?: number) => FootprinterParamsBuilder<"grid" | "p" | "w" | "h" | "ball" | "pad" | "missing" | "tlorigin" | "blorigin" | "trorigin" | "brorigin" | "circularpads" | "pinnumbering">;
    qfn: (num_pins?: number) => FootprinterParamsBuilder<"w" | "h" | "p" | "px" | "py" | "pw" | "pl" | "lrpw" | "lrpl" | "leftrightpadwidth" | "leftrightpadlength" | "leftpins" | "toppins" | "rightpins" | "bottompins" | "lrpins" | "leftrightpins" | "tbpins" | "topbottompins" | "thermalpad" | "thermalpadcenteroffsetx" | "thermalpadcenteroffsety" | "thermalvias" | "thermalviapitch" | "thermalviaid" | "thermalviaod" | "pillpads" | "grid" | "rows" | "rowgap" | "rowspan" | "staggered" | "circularpads" | "pinnumbering" | "missing", "ballcoords">;
    tqfp: (num_pins?: number) => FootprinterParamsBuilder<"w" | "h" | "p" | "pillpads">;
    soic: (num_pins?: number) => FootprinterParamsBuilder<"w" | "p" | "pw" | "pl" | "id" | "od" | "pillpads" | "thermalpad" | "thermalpadcenteroffsetx" | "thermalpadcenteroffsety">;
    mlp: (num_pins?: number) => FootprinterParamsBuilder<"w" | "h" | "p" | "pillpads">;
    ssop: (num_pins?: number) => FootprinterParamsBuilder<"bodywidth" | "bodyheight" | "bodythickness" | "w" | "p" | "thermalpad" | "thermalpadcenteroffsetx" | "thermalpadcenteroffsety">;
    tssop: (num_pins?: number) => FootprinterParamsBuilder<"w" | "p" | "thermalpad" | "thermalpadcenteroffsetx" | "thermalpadcenteroffsety">;
    dfn: (num_pins?: number) => FootprinterParamsBuilder<"w" | "p" | "pw" | "pl" | "missing" | "pillpads" | "thermalpad" | "thermalpadcenteroffsetx" | "thermalpadcenteroffsety" | "thermalvias" | "thermalviapitch" | "thermalviaid" | "thermalviaod" | "cornerpads" | "cornerpadcutlength" | "bodywidth" | "bodylength" | "bodythickness" | "standoff" | "terminalinset" | "terminallength" | "terminalwidth" | "terminalpitch" | "terminalthickness" | "pin1terminalchamfer" | "pin1markwidth">;
    do219ad: () => FootprinterParamsBuilder<"p" | "pw" | "ph" | "cyw" | "cyh" | "bodylength" | "bodywidth" | "bodyheight" | "leadspan" | "cathodelength" | "cathodewidth" | "anodelength" | "anodewidth" | "terminalthickness" | "standoff" | "taperinset" | "markingwidth">;
    pinrow: (num_pins?: number) => FootprinterParamsBuilder<"p" | "id" | "od" | "male" | "female" | "rows" | "pinnumbering" | "smd" | "surfacemount" | "rightangle" | "pw" | "pl" | "pinlabeltextalignleft" | "pinlabeltextaligncenter" | "pinlabeltextalignright" | "pinlabelverticallyinverted" | "pinlabelorthogonal" | "nosquareplating" | "nopinlabels" | "doublesidedpinlabel" | "bottomsidepinlabel" | "silkscreenborder" | "silkscreenlabel" | "cyw" | "cyh", PinrowPinNumbering>;
    headermodule: (num_pins?: number) => FootprinterParamsBuilder<"p" | "id" | "od" | "male" | "female" | "rows" | "pinnumbering" | "smd" | "surfacemount" | "rightangle" | "pw" | "pl" | "pinlabeltextalignleft" | "pinlabeltextaligncenter" | "pinlabeltextalignright" | "pinlabelverticallyinverted" | "pinlabelorthogonal" | "nosquareplating" | "nopinlabels" | "doublesidedpinlabel" | "bottomsidepinlabel" | "silkscreenborder" | "silkscreenlabel" | "cyw" | "cyh", PinrowPinNumbering>;
    smdpinheader: (num_pins?: number) => FootprinterParamsBuilder<"p" | "py" | "pw" | "ph" | "bh">;
    axial: () => FootprinterParamsBuilder<"p" | "id" | "od">;
    radial: () => FootprinterParamsBuilder<"p" | "id" | "od" | "ceramic" | "electrolytic" | "polarized">;
    rj45: (num_pins?: number) => FootprinterParamsBuilder<"ledpins" | "firstpinleft" | "firstpintop" | "p" | "py" | "id" | "od" | "shieldx" | "shieldy" | "shieldid" | "shieldod" | "holex" | "holey" | "holed" | "ledx" | "ledp" | "ledy" | "w" | "h" | "bodyy">;
    hc49: () => FootprinterParamsBuilder<"p" | "id" | "od" | "w" | "h">;
    to220: () => FootprinterParamsBuilder<"w" | "h" | "p" | "id" | "od">;
    to220f: () => FootprinterParamsBuilder<"w" | "h" | "p" | "id" | "od">;
    sot363: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sot886: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sot457: () => FootprinterParamsBuilder<"w" | "p" | "h" | "pl" | "pw" | "wave" | "reflow" | "pillr" | "pillh" | "pillw">;
    sot563: () => FootprinterParamsBuilder<"w" | "p" | "pl" | "pw">;
    sot723: () => FootprinterParamsBuilder<"w" | "h" | "pl" | "pw" | "p">;
    sot23: () => FootprinterParamsBuilder<"w" | "h" | "pl" | "pw">;
    sot25: () => FootprinterParamsBuilder<"w" | "h" | "pl" | "pw">;
    sot: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sot143: () => FootprinterParamsBuilder<"w" | "h" | "p" | "px" | "pw" | "ph" | "pin1padwidth" | "pin1centeroffsetx">;
    sot323: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sot89: () => FootprinterParamsBuilder<"w" | "p" | "pl" | "pw" | "h">;
    sot343: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod323w: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    smc: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pw" | "pl">;
    minimelf: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pw" | "pl">;
    melf: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pw" | "pl">;
    jst: () => FootprinterParamsBuilder<"w" | "h" | "p" | "id" | "pw" | "pl" | "ph" | "sh" | "smd" | "mpx" | "mpy" | "mpw" | "mpl" | "mounttop">;
    micromelf: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pw" | "pl">;
    ms013: () => FootprinterParamsBuilder<"w" | "p">;
    ms012: () => FootprinterParamsBuilder<"w" | "p">;
    lqfp: (num_pins?: number) => FootprinterParamsBuilder<"w" | "h" | "pl" | "pw" | "pillpads">;
    lga: (num_pins?: number) => FootprinterParamsBuilder<"bodywidth" | "bodyheight" | "bodythickness" | "grid" | "p" | "px" | "py" | "lrendpitch" | "tbendpitch" | "cw" | "ccw" | "startingpin" | "w" | "h" | "pl" | "pw" | "pillpads">;
    sma: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    smf: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    smb: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    smbf: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    potentiometer: () => FootprinterParamsBuilder<"w" | "h" | "p" | "id" | "od" | "pw" | "ca">;
    electrolytic: () => FootprinterParamsBuilder<"d" | "p" | "id" | "od">;
    sod923: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod323: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod323he: () => FootprinterParamsBuilder<"p" | "pw" | "ph" | "cyw" | "cyh" | "bodylength" | "bodywidth" | "bodyheight" | "leadspan" | "cathodelength" | "cathodewidth" | "anodelength" | "anodewidth" | "terminalthickness" | "standoff" | "taperinset" | "markingwidth">;
    sod80: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod882: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod882d: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod723: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod523: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod323f: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod323fl: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod128: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod123f: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod123fl: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod123: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod123w: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    sod110: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    to92: () => FootprinterParamsBuilder<"w" | "h" | "p" | "id" | "od" | "inline">;
    to92s: () => FootprinterParamsBuilder<"w" | "h" | "p" | "id" | "od">;
    to92l: () => FootprinterParamsBuilder<"w" | "h" | "p" | "id" | "od">;
    sot223: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw" | "tabpl" | "tabpw" | "taboffset">;
    m2host: () => FootprinterParamsBuilder<never>;
    son: (num_pins?: number) => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw" | "epw" | "eph" | "ep">;
    vson: (num_pins?: number) => FootprinterParamsBuilder<"p" | "w" | "grid" | "ep" | "epx" | "pinw" | "pinh">;
    wson: (num_pins?: number) => FootprinterParamsBuilder<"p" | "rowspan" | "pl" | "pw" | "ep" | "epw" | "eph" | "w" | "h">;
    vssop: (num_pins?: number) => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw" | "thermalpad" | "thermalpadcenteroffsetx" | "thermalpadcenteroffsety">;
    msop: (num_pins?: number) => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw" | "thermalpad" | "thermalpadcenteroffsetx" | "thermalpadcenteroffsety">;
    sot23w: () => FootprinterParamsBuilder<"w" | "h" | "p" | "pl" | "pw">;
    pushbutton: () => FootprinterParamsBuilder<"tllabel" | "trlabel" | "bllabel" | "brlabel">;
    smdpushbutton: (num_pins?: number) => FootprinterParamsBuilder<"px" | "py" | "pw" | "ph">;
    smdslideswitch: (num_pins?: number) => FootprinterParamsBuilder<"signalcols" | "missing" | "p" | "pw" | "pl" | "mounty" | "mpx" | "mpy" | "mpw" | "mpl" | "holex" | "holey" | "holed" | "noholes">;
    fpc: (num_pins?: number) => FootprinterParamsBuilder<"p" | "pw" | "pl" | "staggered" | "reverse" | "py" | "toppl" | "bottompl" | "mpx" | "mpy" | "mounttop" | "mpw" | "mpl">;
    stampboard: () => FootprinterParamsBuilder<"w" | "h" | "left" | "right" | "top" | "bottom" | "p" | "pw" | "pl" | "innerhole" | "innerholeedgedistance" | "silkscreenlabels" | "silkscreenlabelmargin">;
    stampreceiver: () => FootprinterParamsBuilder<"w" | "h" | "left" | "right" | "top" | "bottom" | "p" | "pw" | "pl" | "innerhole" | "innerholeedgedistance">;
    breakoutheaders: () => FootprinterParamsBuilder<"w" | "h" | "left" | "right" | "top" | "bottom" | "p" | "id" | "od">;
    smtpad: () => FootprinterParamsBuilder<"circle" | "rect" | "square" | "pill" | "d" | "pd" | "diameter" | "r" | "pr" | "radius" | "w" | "pw" | "width" | "h" | "ph" | "height" | "s" | "size"> & {
        params: () => any;
        soup: () => AnySoupElement[];
        circuitJson: () => AnyCircuitElement[];
    };
    platedhole: () => FootprinterParamsBuilder<"d" | "hd" | "r" | "hr" | "pd" | "pr">;
    smdpads: (num_pins?: number) => FootprinterParamsBuilder<"p" | "pw" | "ph" | "centerpadwidth">;
    pad: () => FootprinterParamsBuilder<"w" | "h"> & {
        params: () => any;
        soup: () => AnySoupElement[];
        circuitJson: () => AnyCircuitElement[];
    };
    solderjumper: (num_pins?: number) => FootprinterParamsBuilder<"bridged" | "p" | "pw" | "ph">;
    usba: (num_pins?: number) => FootprinterParamsBuilder<"tht" | "pinstart" | "reverse" | "p" | "centerp" | "id" | "ring" | "shieldspan" | "shieldy" | "shieldid" | "shieldring" | "w" | "h" | "bodybottom">;
    usbmicro: (num_pins?: number) => FootprinterParamsBuilder<"frontflange" | "pinstart" | "reverse" | "p" | "pw" | "ph" | "rowy" | "rearspan" | "reary" | "rearhw" | "rearhh" | "rearring" | "frontspan" | "fronthw" | "fronthh" | "frontpw" | "frontph" | "tabspan" | "tabpw" | "tabph" | "w" | "bodytop" | "bodybottom">;
    usbcmidmount: (num_pins?: number) => FootprinterParamsBuilder<"pinstart" | "split" | "reverse" | "noholes" | "rowy" | "ph" | "pw" | "powerpw" | "powerx" | "shellx" | "topy" | "bottomy" | "tophw" | "tophh" | "topring" | "bottomhw" | "bottomhh" | "bottomring" | "holex" | "holey" | "holed" | "shelldepth" | "shellwall" | "cavitydepth" | "tonguesetback" | "tonguethickness" | "bodybottom">;
    params: () => any;
    /** @deprecated use circuitJson() instead */
    soup: () => AnySoupElement[];
    circuitJson: () => AnyCircuitElement[];
    json: () => AnyFootprinterDefinitionOutput[];
    getFootprintNames: () => string[];
};
declare const string: (def: string, options?: FootprinterStringOptions) => Footprinter;
declare const getFootprintNames: () => string[];
declare const getFootprintSizes: () => typeof footprintSizes;
declare const getFootprintNamesByType: () => {
    passiveFootprintNames: string[];
    normalFootprintNames: string[];
};
declare const footprinter: {
    (): Footprinter & {
        string: typeof string;
        getFootprintNames: string[];
        setString: (string: any) => void;
    };
    string: (def: string, options?: FootprinterStringOptions) => Footprinter;
    getFootprintNames: () => string[];
};
declare const fp: {
    (): Footprinter & {
        string: typeof string;
        getFootprintNames: string[];
        setString: (string: any) => void;
    };
    string: (def: string, options?: FootprinterStringOptions) => Footprinter;
    getFootprintNames: () => string[];
};

export { type BgaPinNumbering, type Footprinter, type FootprinterParamsBuilder, type FootprinterStringOptions, type PassiveFootprintFamily, type PinrowPinNumbering, footprinter, fp, getFootprintNames, getFootprintNamesByType, getFootprintSizes, resolvePassiveFootprintDefinition, string };
