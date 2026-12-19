// SET - "Onoda": the Lubang jungle kit (engine/kits/onoda) + the story props driven by stage fx.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Jungle, OnodaProps} from '../../engine/kits/onoda/jungle';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'onoda/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, tod}) => (<><Jungle tod={tod} /><OnodaProps fx={st.fx} f={f} /></>);
export const SetAfter: React.FC<P> = () => null;
