/**
 * Bone names are matched case-insensitively against the loaded GLB.
 * After adding a model, run the dev server and read the "[avatar] bones" log.
 * Flip yawSign or pitchSign if the rig turns away from the pointer.
 * Animation clips are not played, so look-at does not fight skeletal tracks.
 * Idle motion, when enabled, is applied to the model group only.
 */
export const avatarAsset = {
  modelPath: "/models/avatar.glb",
  portraitPath: "/images/profile/portrait.webp",
  backgroundVideoPath: "/media/site-background.mp4",
  personCutoutPath: "/media/person-cutout.webm",
  personCutoutPosterPath: "/media/person-cutout.png",
  resumePath: "/resume/nabeel-hussain-resume.pdf",
  rig: {
    headBoneNames: ["Head", "mixamorigHead", "head", "Wolf3D_Head"],
    leftEyeBoneNames: [
      "LeftEye",
      "mixamorigLeftEye",
      "leftEye",
      "Left_Eye",
      "eyeLeft",
    ],
    rightEyeBoneNames: [
      "RightEye",
      "mixamorigRightEye",
      "rightEye",
      "Right_Eye",
      "eyeRight",
    ],
    eulerOrder: "YXZ" as const,
    yawSign: 1,
    pitchSign: 1,
    maxHeadYaw: 0.38,
    maxHeadPitch: 0.2,
    maxEyeYaw: 0.5,
    maxEyePitch: 0.28,
  },
} as const;
