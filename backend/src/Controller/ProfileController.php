<?php

namespace App\Controller;

use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

class ProfileController extends AbstractController
{
    #[Route('/api/profile', name: 'profile_get', methods: ['GET'])]
    public function getProfile(): JsonResponse
    {
        $user = $this->getUser();

        return new JsonResponse([
            'profileImage' => $user->getProfileImage()
        ]);
    }

    #[Route('/api/profile/upload', name: 'profile_upload', methods: ['POST'])]
    public function uploadPhoto(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $user = $this->getUser();
        $file = $request->files->get('image');

        if (!$file) {
            return new JsonResponse(['error' => 'No image uploaded'], 400);
        }

        $uploadDir = $this->getParameter('kernel.project_dir') . '/public/uploads/profile_images';

        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }

        $filename = uniqid() . '.' . $file->guessExtension();
        $file->move($uploadDir, $filename);

        $user->setProfileImage($filename);
        $em->flush();

        return new JsonResponse([
            'message' => 'Image uploaded',
            'image' => $filename
        ]);
    }

    #[Route('/api/profile/remove-photo', name: 'profile_remove_photo', methods: ['DELETE'])]
    public function removePhoto(EntityManagerInterface $em): JsonResponse
    {
        $user = $this->getUser();
        $image = $user->getProfileImage();

        if ($image) {
            $path = $this->getParameter('kernel.project_dir') . "/public/uploads/profile_images/$image";

            if (file_exists($path)) {
                unlink($path);
            }

            $user->setProfileImage(null);
            $em->flush();
        }

        return new JsonResponse(['message' => 'Photo removed']);
    }
}
