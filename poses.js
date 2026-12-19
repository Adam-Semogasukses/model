import { RigController } from './rigController.js';

export const Poses = {
  // [A] Pose A - tangan kanan ke samping
  A(rig) {
    // Kanan
    rig.setBoneOffset('mixamorigRightArm', 0.2, 0, -1);
    rig.setBoneOffset('mixamorigRightForeArm', -0.7, 0, -1.359);
    rig.setBoneOffset('mixamorigRightHand', 0, 0, -0.1);

    rig.setBoneOffset('mixamorigRightHandThumb1', 0.5, 0, 0);
    rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 0);
    rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 0);

    // Kanan - telunjuk
    rig.setBoneOffset('mixamorigRightHandIndex1', 0, 0, 0);
    rig.setBoneOffset('mixamorigRightHandIndex2', 0, 0, 0);
    rig.setBoneOffset('mixamorigRightHandIndex3', 0, 0, 0);

    // Kanan - tengah
    rig.setBoneOffset('mixamorigRightHandMiddle1', 0.95, 0, 0);
    rig.setBoneOffset('mixamorigRightHandMiddle2', 1.05, 0, 0);
    rig.setBoneOffset('mixamorigRightHandMiddle3', 0.85, 0, 0);

    // Kanan - manis
    rig.setBoneOffset('mixamorigRightHandRing1', 1, 0, 0);
    rig.setBoneOffset('mixamorigRightHandRing2', 1.1, 0, 0);
    rig.setBoneOffset('mixamorigRightHandRing3', 0.9, 0, 0);

    // Kanan - kelingking
    rig.setBoneOffset('mixamorigRightHandPinky1', 1.05, 0, 0);
    rig.setBoneOffset('mixamorigRightHandPinky2', 1.15, 0, 0);
    rig.setBoneOffset('mixamorigRightHandPinky3', 0.95, 0, 0);

    // ========================================================kiri - 

    // Kiri
    rig.setBoneOffset('mixamorigLeftArm', 0.2, 0, 1);
    rig.setBoneOffset('mixamorigLeftForeArm', -0.7, 0, 1.359);
    rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0.1);

    // Kiri - jempol
    rig.setBoneOffset('mixamorigLeftHandThumb1', 0.5, 0, 0);
    rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, 0);
    rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, 0);

    // Kiri - telunjuk
    rig.setBoneOffset('mixamorigLeftHandIndex1', 0, 0, 0);
    rig.setBoneOffset('mixamorigLeftHandIndex2', 0, 0, 0);
    rig.setBoneOffset('mixamorigLeftHandIndex3', 0, 0, 0);

    // Kiri - tengah
    rig.setBoneOffset('mixamorigLeftHandMiddle1', 0.95, 0, 0);
    rig.setBoneOffset('mixamorigLeftHandMiddle2', 1.05, 0, 0);
    rig.setBoneOffset('mixamorigLeftHandMiddle3', 0.85, 0, 0);

    // Kiri - manis
    rig.setBoneOffset('mixamorigLeftHandRing1', 1, 0, 0);
    rig.setBoneOffset('mixamorigLeftHandRing2', 1.1, 0, 0);
    rig.setBoneOffset('mixamorigLeftHandRing3', 0.9, 0, 0);

    // Kiri - kelingking
    rig.setBoneOffset('mixamorigLeftHandPinky1', 1.05, 0, 0);
    rig.setBoneOffset('mixamorigLeftHandPinky2', 1.15, 0, 0);
    rig.setBoneOffset('mixamorigLeftHandPinky3', 0.95, 0, 0);
  },

//===============================================================================
//===============================================================================

B(rig) {
   rig.setBoneOffset('mixamorigRightArm', 0.2, 0, -1);
   rig.setBoneOffset('mixamorigRightForeArm', -1, -0.06, -1.4);
   rig.setBoneOffset('mixamorigRightHand', -0.1, -0.1, -0.1);

   rig.setBoneOffset('mixamorigLeftArm', 0.1, 0.1, 0.98);
   rig.setBoneOffset('mixamorigLeftForeArm', 1.3, 0.1, 1.2);
   rig.setBoneOffset('mixamorigLeftHand', 0, -0.7, 0.1);

  // kiri - Jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, -1);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, -1);
  // kiri - Telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', 0, 0, -0.2);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 0, 0, 0);
  // kiri - Tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 0, 0, 0);
  // kiri - Manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 0, 0, 0.2);
  rig.setBoneOffset('mixamorigLeftHandRing2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 0, 0, 0);
  // kiri - Kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 1.05, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 1.15, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 0.95, 0, 0);
  // ========================================================
  // kanan - Jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);
  // kanan - Telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.3);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0)
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);
},

//===============================================================================
//===============================================================================

C (rig){
  // kanan
  rig.setBoneOffset('mixamorigRightArm', 0.6, 0, -0.9);
  rig.setBoneOffset('mixamorigRightForeArm', 0, 0, -1.8);
  rig.setBoneOffset('mixamorigRightHand', 0.3, -0.2, 0)
  
  // kiri
  rig.setBoneOffset('mixamorigLeftArm', 0.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0);
  
  //kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0.4, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 0.4);
  // Kanan - telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0.3, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0.4, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);
},

//===============================================================================
//===============================================================================

D(rig){
  rig.setBoneOffset('mixamorigRightArm', 0.17, 0, -1);
  rig.setBoneOffset('mixamorigRightForeArm', -1, -0.06, -1.4);
  rig.setBoneOffset('mixamorigRightHand', -0.1, 1, -0.1);

  rig.setBoneOffset('mixamorigLeftArm', 0.3, 0.1, 0.9);
  rig.setBoneOffset('mixamorigLeftForeArm', -1.1, 0, 1.81);
  rig.setBoneOffset('mixamorigLeftHand', -0.5, 0, -0.5);

  // kiri - Jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, -1);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, -1);
  // kiri - Telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', 0, 0, -0.4);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 0, 0, 0);
  //kiri - tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 1.6, 0, 0);
  //kiri - manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 1.5, 0, 0.2);
  rig.setBoneOffset('mixamorigLeftHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 1.6, 0, 0);
  //kiri - kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 1.5, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 1.6, 0, 0);

  //========================================================
  
  // kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0.4, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 0.4);
  // Kanan - telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0.3, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0.4, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);
},

//===============================================================================
//===============================================================================

E(rig){
  rig.setBoneOffset('mixamorigLeftArm', 0.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0);
  
  rig.setBoneOffset('mixamorigRightArm', 0.3, 0, -0.9);
  rig.setBoneOffset('mixamorigRightForeArm', 0, 0, -1.8);
  rig.setBoneOffset('mixamorigRightHand', 0.28, 1, 1)

  // Jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);
  // Telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0, 0, 0);
  // Tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 0, 0, 0);
  // Manis
  rig.setBoneOffset('mixamorigRightHandRing1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 0, 0, 0);
  // Kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.05, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.15, 0, -1);
  rig.setBoneOffset('mixamorigRightHandPinky3', 0.95, 0, 0);
},

//===============================================================================
//===============================================================================

F(rig){
  rig.setBoneOffset('mixamorigRightArm', -0.3, 0, -1);
  rig.setBoneOffset('mixamorigRightForeArm', 1, -0.1, -1.5);
  rig.setBoneOffset('mixamorigRightHand', 0, 1, 0.5);

  rig.setBoneOffset('mixamorigLeftArm', 0.2, 0, 0.7);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, 0.3, 1.65);
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0.3);

  // kanan - Jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);
  // kanan - Telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', -0.1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', -0.1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', -0.1, 0, 0);
  // kanan - Tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 0, 0, 0);
  // kanan - Manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // kanan - Kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.15, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 0.95, 0, 0);

//===============================================================================

  // kiri - Jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, -1);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, -1);
  // kiri - Telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', 0, 0, -0.4);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 0, 0, 0);
  //kiri - tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 1.6, 0, 0);
  //kiri - manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 1.5, 0, 0.2);
  rig.setBoneOffset('mixamorigLeftHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 1.6, 0, 0);
  //kiri - kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 1.5, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 1.6, 0, 0);
},

//===============================================================================
//===============================================================================

G(rig){
  rig.setBoneOffset('mixamorigRightArm', 0.6, -0.7, 0);
  rig.setBoneOffset('mixamorigRightForeArm', 0, 0, -1.4);
  rig.setBoneOffset('mixamorigRightHand', 0, 0, 0);

  rig.setBoneOffset('mixamorigLeftArm', 0.6, 0.7, 0);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, 0, 1.7);
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0);
  // kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0.1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', -0.1, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);
  // Kanan - telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 1.5, 0, 0.1);
  rig.setBoneOffset('mixamorigRightHandIndex2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 1.6, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);
//==================================================================
  // kiri - jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0.1, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb2', -0.1, 0, -1);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, -1);
  // kiri - telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', 1.5, 0, -0.1);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 1.6, 0, 0);
  // kiri - tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 1.6, 0, 0);
  // kiri - manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 1.5, 0, 0.2);
  rig.setBoneOffset('mixamorigLeftHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 1.6, 0, 0);
  // kiri - kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 1.5, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 1.6, 0, 0);
},

//===============================================================================
//===============================================================================

H(rig){
  rig.setBoneOffset('mixamorigRightArm', 0.17, 0, -1);
  rig.setBoneOffset('mixamorigRightForeArm', -1, -0.5, -1.4);
  rig.setBoneOffset('mixamorigRightHand', -0.7, 1.1, 0.1);

  rig.setBoneOffset('mixamorigLeftArm', 0.5, 0.65, 1);
  rig.setBoneOffset('mixamorigLeftForeArm', -1, 0.3, 0.8);
  rig.setBoneOffset('mixamorigLeftHand', -0.7, -1.1, -0.1);
  // kiri - Jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, -1);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, -1);
  // kiri - Telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 0, 0, 0);
  //kiri - tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 1.6, 0, 0);
  //kiri - manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 1.5, 0, 0.2);
  rig.setBoneOffset('mixamorigLeftHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 1.6, 0, 0);
  //kiri - kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 1.5, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 1.6, 0, 0);
  //==================================================================
  // kanan - Jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);
  // kanan - Telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', -0.4, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', -0.1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0, 0, 0);
  // kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', -0.2, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 0, 0, 0);
  // kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);
},

//===============================================================================
//===============================================================================

I(rig){
  rig.setBoneOffset('mixamorigRightArm', 0.4, 0, -1);
  rig.setBoneOffset('mixamorigRightForeArm', 0, 0, -1.5);
  rig.setBoneOffset('mixamorigRightHand', 0, -1, 0);

  rig.setBoneOffset('mixamorigLeftArm', 0.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0);
  // Kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0.1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', -0.1, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);
  // Kanan - telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 1.5, 0, 0.1);
  rig.setBoneOffset('mixamorigRightHandIndex2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 1.6, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', -1, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 0, 0, 0);
},

//===============================================================================
//===============================================================================

J(rig){
  rig.setBoneOffset('mixamorigLeftArm', 0.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0);
  
  rig.setBoneOffset('mixamorigRightArm', 0.3, 0, -0.9);
  rig.setBoneOffset('mixamorigRightForeArm', 0, 0, -1.8);
  rig.setBoneOffset('mixamorigRightHand', 0.28, 1, 0.9)

  // Jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0.1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', -0.1, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);

    // Kanan - telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 1.5, 0, 0.1);
  rig.setBoneOffset('mixamorigRightHandIndex2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 1.6, 0, 0);

    // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);

    // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);

    // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 0, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandPinky2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 0, 0, 0);
},

//===============================================================================
//===============================================================================

K(rig){
  rig.setBoneOffset('mixamorigRightArm', 0.17, 0.35, -1.1);
  rig.setBoneOffset('mixamorigRightForeArm', -1, -0.06, -1.7);
  rig.setBoneOffset('mixamorigRightHand', 1.5, 1, -1.3);

  rig.setBoneOffset('mixamorigLeftArm', 0.3, 0.1, 0.9);
  rig.setBoneOffset('mixamorigLeftForeArm', -1.1, 0, 1.81);
  rig.setBoneOffset('mixamorigLeftHand', -0.5, 0, -0.5);

  // kiri - Jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, -1);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, -1);
  // kiri - Telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', 0, 0, -0.4);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 0, 0, 0);
  //kiri - tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 1.6, 0, 0);
  //kiri - manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 1.5, 0, 0.2);
  rig.setBoneOffset('mixamorigLeftHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 1.6, 0, 0);
  //kiri - kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 1.5, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 1.6, 0, 0);

  //========================================================

  rig.setBoneOffset('mixamorigRightHandThumb1', 0.1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', -0.1, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);
  // Kanan - telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', -0.1, 0, 0.1);
  rig.setBoneOffset('mixamorigRightHandIndex2', 2, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 1.6, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);
},
//===============================================================================
//===============================================================================

L(rig){
  // kanan
  rig.setBoneOffset('mixamorigRightArm', 0.6, 0, -0.9);
  rig.setBoneOffset('mixamorigRightForeArm', 0, 0, -1.8);
  rig.setBoneOffset('mixamorigRightHand', 0, -1, 0)
  
  // kiri
  rig.setBoneOffset('mixamorigLeftArm', 0.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0);
  
  //kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 0);
  // Kanan - telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', -0.2, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);
},

//===============================================================================
//===============================================================================

M(rig){
  // Kanan
  rig.setBoneOffset('mixamorigRightArm', -0.3, 0, -1);
  rig.setBoneOffset('mixamorigRightForeArm', 1, -0.1, -1.5);
  rig.setBoneOffset('mixamorigRightHand', 0, 0.9, 0.5);

  // Kiri                                                   
  rig.setBoneOffset('mixamorigLeftArm', 0.35, 0, 1.05);
  rig.setBoneOffset('mixamorigLeftForeArm', -1.1, 0, 1.81);
  rig.setBoneOffset('mixamorigLeftHand', -0.5, 0.2, -0.5);

  // kanan - Jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);
  // kanan - Telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', -0.1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', -0.1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', -0.1, 0, 0);
  // kanan - Tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 0, 0, 0);
  // kanan - Manis
  rig.setBoneOffset('mixamorigRightHandRing1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 0, 0, 0);
  // kanan - Kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.15, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 0.95, 0, 0);

//==================================================================

  // kiri - Jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, 0);
  // kiri - Telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 0, 0, 0);
  //kiri - tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 0, 0, 0);
  //kiri - manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 0, 0, 0);
  //kiri - kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 0, 0, 0);
},

//===============================================================================
//===============================================================================

N(rig){
  // Kanan
  rig.setBoneOffset('mixamorigRightArm', -0.3, 0, -1);
  rig.setBoneOffset('mixamorigRightForeArm', 1, -0.1, -1.5);
  rig.setBoneOffset('mixamorigRightHand', 0, 0.9, 0.5);

  // Kiri                                                   
  rig.setBoneOffset('mixamorigLeftArm', 0.35, 0, 1.05);
  rig.setBoneOffset('mixamorigLeftForeArm', -1.1, 0, 1.81);
  rig.setBoneOffset('mixamorigLeftHand', -0.5, 0.2, -0.5);

  // kanan - Jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);
  // kanan - Telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', -0.1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', -0.1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', -0.1, 0, 0);
  // kanan - Tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 0, 0, 0);
  // kanan - Manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // kanan - Kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.15, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 0.95, 0, 0);

//==================================================================

  // kiri - Jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, 0);
  // kiri - Telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 0, 0, 0);
  //kiri - tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 0, 0, 0);
  //kiri - manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 0, 0, 0);
  //kiri - kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 0, 0, 0);
},

//===============================================================================
//===============================================================================

O(rig){
  // kanan
  rig.setBoneOffset('mixamorigRightArm', 0.6, 0, -0.9);
  rig.setBoneOffset('mixamorigRightForeArm', 0, 0, -1.8);
  rig.setBoneOffset('mixamorigRightHand', 0.3, 0, 0)
  
  // kiri
  rig.setBoneOffset('mixamorigLeftArm', 0.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0);
  
  //kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0.2, -1, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 0.5);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 0.5);
  // Kanan - telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 0.7, 0, 0.4);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0.4, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 1, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 0, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 0, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 0, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 0, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 0, 0, 0);
},

//===============================================================================
//===============================================================================

P(rig){
  rig.setBoneOffset('mixamorigRightArm', 0.6, -0.12, -1);
  rig.setBoneOffset('mixamorigRightForeArm', 0, 0, -1.35);
  rig.setBoneOffset('mixamorigRightHand', 0.3, -0.2, 0);

  rig.setBoneOffset('mixamorigLeftArm', 0.3, 0.1, 0.9);
  rig.setBoneOffset('mixamorigLeftForeArm', -1.1, 0, 1.81);
  rig.setBoneOffset('mixamorigLeftHand', -0.5, 0, -0.5);

  // kiri - Jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, -1);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, -1);
  // kiri - Telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', 0, 0, -0.4);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 0, 0, 0);
  //kiri - tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 1.6, 0, 0);
  //kiri - manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 1.5, 0, 0.2);
  rig.setBoneOffset('mixamorigLeftHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 1.6, 0, 0);
  //kiri - kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 1.5, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 1.6, 0, 0);

  //========================================================

  //kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0.4, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 0.4);
  // Kanan - telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 0.8, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0.3, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);
},


//==================================================================
//==================================================================

Q(rig){
  // kanan
  rig.setBoneOffset('mixamorigRightArm', 0.36, 0, -0.9);
  rig.setBoneOffset('mixamorigRightForeArm', 0, 0, -1.6);
  rig.setBoneOffset('mixamorigRightHand', 0.3, -0.3, -0.3)
  
  // kiri
  rig.setBoneOffset('mixamorigLeftArm', 0.2, 0, 0.7);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, 0.3, 1.65);
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0.3);
  
  //kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0.2, -1, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 0.5);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 0.5);
  // Kanan - telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 0.7, 0, 0.4);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0.4, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 1, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 0, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 0, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 0, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 0, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 0, 0, 0);
  
  //==================================================================

  // kiri - Jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, -1);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, -1);
  // kiri - Telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', 0, 0, -0.4);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 0, 0, 0);
  //kiri - tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 1.6, 0, 0);
  //kiri - manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 1.5, 0, 0.2);
  rig.setBoneOffset('mixamorigLeftHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 1.6, 0, 0);
  //kiri - kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 1.5, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 1.6, 0, 0);
},

//==================================================================
//==================================================================

R(rig){
  rig.setBoneOffset('mixamorigRightArm', 0.17, 0, -1);
  rig.setBoneOffset('mixamorigRightForeArm', -1, -0.5, -1.4);
  rig.setBoneOffset('mixamorigRightHand', -0.7, 1.1, -0.1);

  // kiri
  rig.setBoneOffset('mixamorigLeftArm', 0.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0);

  //kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0.3, 0, 0.6);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 0);
  // kanan - Telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', -0.4, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', -0.1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0, 0, 0);
  // kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', -0.2, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 0, 0, 0);
  // kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);
},

//==================================================================
//==================================================================

S(rig){

  // kanan
  rig.setBoneOffset('mixamorigRightArm', 0.3, -0.1, -0.7);
  rig.setBoneOffset('mixamorigRightForeArm', 0, -0.2, -1.6);
  rig.setBoneOffset('mixamorigRightHand', -0.1, 0, -0.1)
  // kiri
  rig.setBoneOffset('mixamorigLeftArm', 0, 0.1, 1.03);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, -0.2, 1.36);
  rig.setBoneOffset('mixamorigLeftHand', 0.1, 0.3, 0.1);

  // kanan - Jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);
  // kanan - Telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0.3, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0.3, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.3);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0)
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);

  //==================================================================

  //kiri - jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0.4, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, -0.4);
  // kiri - telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 0.3, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 0.4, 0, 0);
  // kiri - tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 1.6, 0, 0);
  // kiri - manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 1.5, 0, 0.2);
  rig.setBoneOffset('mixamorigLeftHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 1.6, 0, 0);
  // kiri - kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 1.5, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 1.6, 0, 0);
},

//==================================================================
//==================================================================

T(rig){

  // kanan
  rig.setBoneOffset('mixamorigRightArm', 0.3, -0.4, -0.7);
  rig.setBoneOffset('mixamorigRightForeArm', 0, -0.2, -1.6);
  rig.setBoneOffset('mixamorigRightHand', -0.5, 0, -0.2)
  // kiri
  rig.setBoneOffset('mixamorigLeftArm', -0.1, 0.1, 0.97);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, -0.2, 1.55);
  rig.setBoneOffset('mixamorigLeftHand', 0.32, 0.3, 0.1);

  // kiri - Jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, -1);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, -1);
  // kiri - Telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 0, 0, 0);
  //kiri - tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 1.6, 0, 0);
  //kiri - manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 1.5, 0, 0.2);
  rig.setBoneOffset('mixamorigLeftHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 1.6, 0, 0);
  //kiri - kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 1.5, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 1.6, 0, 0);
  
  //==================================================================

  //kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);
  // Kanan - Telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.3);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0)
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);

},

//==================================================================
//==================================================================

U(rig){
  // kanan
  rig.setBoneOffset('mixamorigRightArm', 0.8, 0, -1);
  rig.setBoneOffset('mixamorigRightForeArm', 0, 0, -1.5);
  rig.setBoneOffset('mixamorigRightHand', -0.5, 0, 0);

  // kiri
  rig.setBoneOffset('mixamorigLeftArm', 0.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0);

  //kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 0.4);
  // Kanan - telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 0.8, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);
},

//==================================================================
//==================================================================

V(rig){
  // Kanan
  rig.setBoneOffset('mixamorigRightArm', 0.2, 0, -1);
  rig.setBoneOffset('mixamorigRightForeArm', -0.7, 0, -1.359);
  rig.setBoneOffset('mixamorigRightHand', -0.6, -0.5, 0);
  // kiri
  rig.setBoneOffset('mixamorigLeftArm', 0.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0);

  // kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0.1, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', -0.1, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);
  // Kanan - telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 0, 0, -0.1);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 0, 0, 0.1);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 0, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);
},

//==================================================================
//==================================================================

W(rig){
  // Kanan
  rig.setBoneOffset('mixamorigRightArm', 0.4, -0.198, -1.02);
  rig.setBoneOffset('mixamorigRightForeArm', -1.2, 0, -1.359);
  rig.setBoneOffset('mixamorigRightHand', 0, 0, 0.7);
  
  // Kiri
  rig.setBoneOffset('mixamorigLeftArm', 0.4, 0.23, 1);
  rig.setBoneOffset('mixamorigLeftForeArm', -1.2, 0, 1.359);;
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, -0.7);
  
  //kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 0);
  // Kanan - telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', -0.2, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);
  
  //==================================================================

  //kiri - jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, 0);
  // kiri - telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', -0.2, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 0, 0, 0);
  // kiri - tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 1.6, 0, 0);
  // kiri - manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 1.5, 0, 0.2);
  rig.setBoneOffset('mixamorigLeftHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 1.6, 0, 0);
  // kiri - kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 1.5, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 1.6, 0, 0);
},

//==================================================================
//==================================================================

X(rig){

  // kanan
  rig.setBoneOffset('mixamorigRightArm', 0.2, -0.2, -1);
  rig.setBoneOffset('mixamorigRightForeArm', -0.7, 0, -1.359);
  rig.setBoneOffset('mixamorigRightHand', -0.1, 0.5, -0.1);
  // kiri
  rig.setBoneOffset('mixamorigLeftArm', 0.2, 0.2, 1);
  rig.setBoneOffset('mixamorigLeftForeArm', -0.7, 0, 1.359);
  rig.setBoneOffset('mixamorigLeftHand', -0.1, -0.5, -0.1);

  // kiri - Jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, -1);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, -1);
  // kiri - Telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 0, 0, 0);
  //kiri - tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 1.6, 0, 0);
  //kiri - manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 1.5, 0, 0.2);
  rig.setBoneOffset('mixamorigLeftHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 1.6, 0, 0);
  //kiri - kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 1.5, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 1.6, 0, 0);
  
  //==================================================================

  //kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);
  // Kanan - Telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.3);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0)
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);

},

//==================================================================
//==================================================================

Y(rig){

  // kanan
  rig.setBoneOffset('mixamorigRightArm', 0.2, -0.2, -1);
  rig.setBoneOffset('mixamorigRightForeArm', -0.7, 0, -1.359);
  rig.setBoneOffset('mixamorigRightHand', -0.1, 0.5, -0.1);
  // Kiri
  rig.setBoneOffset('mixamorigLeftArm', 0.4, 0.23, 1.15);
  rig.setBoneOffset('mixamorigLeftForeArm', -1.2, 0, 1.38);
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, -0.7);
  
  //kiri - jempol
  rig.setBoneOffset('mixamorigLeftHandThumb1', 0, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandThumb2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandThumb3', 0, 0, 0);
  // kiri - telunjuk
  rig.setBoneOffset('mixamorigLeftHandIndex1', -0.2, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandIndex3', 0, 0, 0);
  // kiri - tengah
  rig.setBoneOffset('mixamorigLeftHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandMiddle3', 1.6, 0, 0);
  // kiri - manis
  rig.setBoneOffset('mixamorigLeftHandRing1', 1.5, 0, 0.2);
  rig.setBoneOffset('mixamorigLeftHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandRing3', 1.6, 0, 0);
  // kiri - kelingking
  rig.setBoneOffset('mixamorigLeftHandPinky1', 1.5, 0, 0.4);
  rig.setBoneOffset('mixamorigLeftHandPinky2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftHandPinky3', 1.6, 0, 0);

  //==================================================================

  //kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 1);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 1);
  // Kanan - Telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0, 0, 0);
  // Kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 1.5, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 1.6, 0, 0);
  // Kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 1.5, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 1.6, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 1.6, 0, 0);
  // Kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 1.5, 0, -0.3);
  rig.setBoneOffset('mixamorigRightHandPinky2', 1.6, 0, 0)
  rig.setBoneOffset('mixamorigRightHandPinky3', 1.6, 0, 0);

},

//==================================================================
//==================================================================

Z (rig){
  // kanan
  rig.setBoneOffset('mixamorigRightArm', 0.6, 0, -0.9);
  rig.setBoneOffset('mixamorigRightForeArm', 0, 0, -1.8);
  rig.setBoneOffset('mixamorigRightHand', 1, -0.2, 0)
  
  // kiri
  rig.setBoneOffset('mixamorigLeftArm', 0.6, 0, 0);
  rig.setBoneOffset('mixamorigLeftForeArm', 0, 0, 0);
  rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0);
  
  //kanan - jempol
  rig.setBoneOffset('mixamorigRightHandThumb1', -0.2, 0, 0.6);
  rig.setBoneOffset('mixamorigRightHandThumb2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandThumb3', 0, 0, 0);
  // kanan - Telunjuk
  rig.setBoneOffset('mixamorigRightHandIndex1', 0, 0, 0.2);
  rig.setBoneOffset('mixamorigRightHandIndex2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandIndex3', 0, 0, 0);
  // kanan - tengah
  rig.setBoneOffset('mixamorigRightHandMiddle1', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandMiddle3', 0, 0, 0);
  // kanan - manis
  rig.setBoneOffset('mixamorigRightHandRing1', 0, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandRing2', 0, 0, 0);
  rig.setBoneOffset('mixamorigRightHandRing3', 0, 0, 0);
  // kanan - kelingking
  rig.setBoneOffset('mixamorigRightHandPinky1', 0, 0, -0.4);
  rig.setBoneOffset('mixamorigRightHandPinky2', 0, 0, -0.2);
  rig.setBoneOffset('mixamorigRightHandPinky3', 0, 0, 0);
},

//==================================================================
//==================================================================

  poseNengok(rig) {
   rig.setBoneOffset('mixamorigRightArm', 0, 0, 0);
   rig.setBoneOffset('mixamorigRightForeArm', 0, 0, 0);
   rig.setBoneOffset('mixamorigRightHand', 0, 0, 0);

   rig.setBoneOffset('mixamorigLeftArm', 0, 0, 0);
   rig.setBoneOffset('mixamorigLeftForeArm', 0, 0, 0);
   rig.setBoneOffset('mixamorigLeftHand', 0, 0, 0);
  }
};
